from math import sqrt

def mean(arr):
    return sum(arr) / len(arr) if arr else 0.0

def stddev(arr):
    if len(arr) < 2:
        return 0.0
    m = mean(arr)
    variance = mean([(x - m) ** 2 for x in arr])
    return sqrt(variance)

def calc_max_drawdown(equity_curve):
    peak = float('-inf')
    max_dd = 0.0
    for point in equity_curve:
        eq = point["equity"]
        peak = max(peak, eq)
        dd = (peak - eq) / peak if peak > 0 else 0
        max_dd = max(max_dd, dd)
    return max_dd

def longest_streak(bools, win=True):
    max_streak = 0
    current = 0
    for b in bools:
        if b is win:
            current += 1
            max_streak = max(max_streak, current)
        else:
            current = 0
    return max_streak

def clamp(x, lo, hi):
    return max(lo, min(hi, x))
