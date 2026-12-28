//! Square-plate nodal patterns: https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/eeedf569bccb5ddd18a08cc54c2f7beb_MIT8_03SCF16_Text_Ch11.pdf

const std = @import("std");

const Mode = struct {
    m: f32,
    n: f32,
    balance: f32,
    midi: u8,
};

const modes = [_]Mode{
    .{ .m = 4, .n = 2, .balance = 0.86, .midi = 50 },
    .{ .m = 3, .n = 1, .balance = -0.74, .midi = 54 },
    .{ .m = 4, .n = 0, .balance = 0.81, .midi = 57 },
    .{ .m = 5, .n = 3, .balance = 0.91, .midi = 59 },
    .{ .m = 6, .n = 2, .balance = -0.8, .midi = 62 },
    .{ .m = 6, .n = 4, .balance = 0.72, .midi = 64 },
    .{ .m = 7, .n = 1, .balance = -0.87, .midi = 66 },
    .{ .m = 8, .n = 2, .balance = 0.62, .midi = 69 },
};
const phrase = [_]usize{ 0, 2, 3, 1, 4, 6, 5, 3, 7, 4, 2, 1 };
const travel = 1.4;
const dwell = 1.0;
const Point = @Vector(2, f32);
const grains = 6800;
var points: [grains]Point = undefined;
var velocities: [grains]Point = undefined;
var chatter: [grains]Point = undefined;
const cells = 12;
var flutter: [cells + 1][cells + 1]f32 = undefined;
var seed: u32 = 0;
const Weights = @Vector(modes.len, f32);
var pitch: f32 = 0;
var start_pitch: f32 = 0;
var blend: Weights = undefined;
var start_blend: Weights = undefined;
var target: usize = 0;
var phrase_index: usize = 0;
var elapsed: f32 = travel;
var stir: f32 = 0;
var shake: f32 = 0;

fn random() f32 {
    seed = seed *% 1664525 +% 1013904223;
    return @as(f32, @floatFromInt(seed >> 8)) / 16777216.0;
}

fn bounded(p: Point) Point {
    return @max(@as(Point, @splat(0)), @min(@as(Point, @splat(1)), p));
}

const Field = struct { height: f32, pull: Point };

fn only(index: usize) Weights {
    var weights: [modes.len]f32 = @splat(0);
    weights[index] = 1;
    return weights;
}

/// How far the plate swings at a point, and the step from there to the nearest nodal line.
fn field(weights: [modes.len]f32, p: Point, ripple: f32) Field {
    var value: f32 = 0;
    var gradient: Point = @splat(0);
    for (modes, weights) |mode, weight| {
        if (weight < 0.01) continue;
        const m = mode.m * std.math.pi;
        const n = mode.n * std.math.pi;
        const mx = m * p[0];
        const my = m * p[1];
        const nx = n * p[0];
        const ny = n * p[1];
        value += weight * (@cos(mx) * @cos(ny) + mode.balance * @cos(nx) * @cos(my));
        const dx = -m * @sin(mx) * @cos(ny) - mode.balance * n * @sin(nx) * @cos(my);
        const dy = -n * @cos(mx) * @sin(ny) - mode.balance * m * @cos(nx) * @sin(my);
        gradient += Point{ dx, dy } * @as(Point, @splat(weight));
    }
    const slope = @sqrt(@max(1, @reduce(.Add, gradient * gradient)));
    const step = (ripple - value / slope) / slope;
    const offset = gradient * @as(Point, @splat(step));
    return .{
        .height = @abs(value),
        .pull = std.math.clamp(offset, @as(Point, @splat(-0.035)), @as(Point, @splat(0.035))),
    };
}

// Adjacent grains feel the same slight movement across a ridge.
fn rippleAt(p: Point) f32 {
    const pos = p * @as(Point, @splat(cells));
    const x = @min(cells - 1, @as(usize, @intFromFloat(pos[0])));
    const y = @min(cells - 1, @as(usize, @intFromFloat(pos[1])));
    const u = pos[0] - @as(f32, @floatFromInt(x));
    const v = pos[1] - @as(f32, @floatFromInt(y));
    const a = std.math.lerp(flutter[y][x], flutter[y][x + 1], u);
    const b = std.math.lerp(flutter[y + 1][x], flutter[y + 1][x + 1], u);
    return std.math.lerp(a, b, v);
}

fn scatter(dt: f32) void {
    // Let patches of sand flutter together, with faster noise for individual grains.
    // Scale fresh noise by the variance lost to damping at this frame rate.
    const slow = @exp(-dt / 0.16);
    const fast = @exp(-dt / 0.035);
    for (&flutter) |*row| {
        for (row) |*f| f.* = slow * f.* + @sqrt(1 - slow * slow) * (random() - 0.5);
    }
    const grip = @min(1, shake * 3);
    const energy = shake * (0.25 + 0.75 * shake) * @exp2((57 - pitch) / 24);
    for (&points, &velocities, &chatter, 0..) |*p, *v, *noise, i| {
        const ripple = rippleAt(p.*);
        const here = field(blend, p.*, ripple * 0.052 * energy);
        const weight = 0.6 + 0.8 * @mod(@as(f32, @floatFromInt(i)) * 0.618034, 1);
        noise.* = noise.* * @as(Point, @splat(fast)) +
            Point{ random() - 0.5, random() - 0.5 } * @as(Point, @splat(@sqrt(1 - fast * fast)));
        // Static friction leaves the bank a few grains wide when the plate falls quiet.
        const distance = @sqrt(@reduce(.Add, here.pull * here.pull));
        const pull = @max(0, 1 - 0.0045 * weight / @max(distance, 0.0001));
        const loose = (0.24 + 0.55 * @abs(ripple)) / (weight * weight);
        const agitation = energy * (loose + @min(1.6 * here.height, 0.8));
        const force = here.pull * @as(Point, @splat(11 * grip * pull)) + noise.* * @as(Point, @splat(agitation));
        v.* += (force - v.*) * @as(Point, @splat(1 - @exp(-15 * dt / weight)));
        const next = p.* + v.* * @as(Point, @splat(dt));
        p.* = bounded(next);
        v.* = @select(f32, next == p.*, v.*, v.* * @as(Point, @splat(-0.4)));
    }
}

export fn init() [*]const Point {
    seed = 317;
    for (&points, 0..) |*p, i| {
        p.* = .{ random(), random() };
        if (i % 41 == 0) continue;
        for (0..10) |_| p.* = bounded(p.* + field(only(0), p.*, 0).pull);
        const spread = if (i % 9 == 0) @as(f32, 0.018) else 0.0045;
        p.* = bounded(p.* + Point{ random() - random(), random() - random() } * @as(Point, @splat(spread)));
    }
    velocities = @splat(@splat(0));
    chatter = @splat(@splat(0));
    flutter = @splat(@splat(0));
    stir = 0;
    shake = 0;
    target = 0;
    phrase_index = 0;
    elapsed = travel;
    pitch = modes[0].midi;
    blend = only(0);
    return &points;
}

export fn count() usize {
    return grains;
}

export fn note_count() usize {
    return modes.len;
}

export fn selected() usize {
    return target;
}

export fn note(index: usize) u8 {
    return modes[@min(index, modes.len - 1)].midi;
}

export fn select(index: usize) void {
    const next = @min(index, modes.len - 1);
    if (next == target) return;
    start_pitch = pitch;
    start_blend = blend;
    target = next;
    elapsed = 0;
    stir = 1;
}

export fn moving() bool {
    return shake > 0;
}

/// `level` is how loud the plate sounds, from 0 to about 1. A new note stirs the sand even in silence.
export fn advance(seconds: f32, alive: bool, level: f32) f32 {
    const dt = std.math.clamp(seconds, 0, 0.1);
    if (elapsed < travel) {
        elapsed = @min(travel, elapsed + dt);
        const t = 8 * elapsed / travel;
        const mix = (1 - (1 + t) * @exp(-t)) / (1 - 9 * @exp(@as(f32, -8)));
        const dest: f32 = @floatFromInt(modes[target].midi);
        pitch = start_pitch + mix * (dest - start_pitch);
        blend = start_blend + (only(target) - start_blend) * @as(Weights, @splat(mix));
    } else if (alive) {
        elapsed += dt;
        if (elapsed >= travel + dwell) {
            phrase_index = (phrase_index + 1) % phrase.len;
            if (phrase[phrase_index] == target) phrase_index = (phrase_index + 1) % phrase.len;
            select(phrase[phrase_index]);
        }
    } else elapsed = travel;
    // Only supply a synthetic ring for silent note changes. Muting must not restart it.
    if (level > 0) stir = 0;
    if (elapsed > travel / 2.0) stir *= @exp(-dt / 0.55);
    // Finish carrying the sand to the selected pattern even if muted halfway through.
    const glide: f32 = if (elapsed < travel) 0.25 else 0;
    const drive = @max(glide, stir, @min(level, 1.25));
    // The plate rings on, so the sand settles after the sound has stopped.
    shake += (drive - shake) * (1 - @exp(-dt / @as(f32, if (drive > shake) 0.03 else 0.2)));
    if (shake > 0.004) {
        if (dt > 0) scatter(dt);
    } else shake = 0;
    return 440 * @exp2((pitch - 69) / 12);
}

test "a glide retargets continuously and dwells for a second before the next note" {
    _ = init();
    const first = advance(0, true, 0);
    select(4);
    try std.testing.expectEqual(first, advance(0, false, 0));
    const intermediate = advance(0.1, false, 0);
    try std.testing.expect(intermediate > first);
    const before = points[173];
    select(2);
    try std.testing.expectEqual(intermediate, advance(0, false, 0));
    try std.testing.expectEqual(before, points[173]);
    for (0..15) |_| _ = advance(0.1, false, 0);
    const held = advance(0, false, 0);
    for (0..9) |_| try std.testing.expectEqual(held, advance(0.1, true, 0));
    try std.testing.expectEqual(@as(usize, 2), selected());
    for (0..2) |_| _ = advance(0.1, true, 0);
    try std.testing.expect(selected() != 2);
}

fn meanHeight() f32 {
    var sum: f32 = 0;
    for (points) |p| sum += field(only(target), p, 0).height;
    return sum / grains;
}

test "a quiet glide follows the voice and settles on the selected note if muted" {
    _ = init();
    select(4);
    const initial = meanHeight();
    for (0..15) |_| _ = advance(1.0 / 60.0, false, 0.35);
    try std.testing.expect(shake <= 0.35);
    for (0..150) |_| _ = advance(1.0 / 60.0, false, 0);
    try std.testing.expect(!moving());
    try std.testing.expect(meanHeight() < initial * 0.2);
}

test "sand gathers on the new lines, dances with the sound and rests after it" {
    _ = init();
    try std.testing.expect(!moving());
    select(4);
    const scattered = meanHeight();
    for (0..90) |_| _ = advance(1.0 / 60.0, false, 0.8);
    try std.testing.expect(meanHeight() < scattered * 0.4);
    for (0..300) |_| _ = advance(1.0 / 60.0, false, 0);
    try std.testing.expect(!moving());
    const rested = points;
    _ = advance(0.1, false, 0);
    try std.testing.expectEqual(rested, points);
    for (0..6) |_| _ = advance(1.0 / 60.0, false, 0.8);
    try std.testing.expect(moving() and !std.meta.eql(rested, points));
    for (0..6) |_| _ = advance(1.0 / 60.0, false, 0);
    try std.testing.expect(moving());
    for (points) |p| try std.testing.expect(@reduce(.And, p >= Point{ 0, 0 }) and @reduce(.And, p <= Point{ 1, 1 }));
}
