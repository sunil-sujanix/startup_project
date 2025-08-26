import random
from datetime import date, timedelta
from math import sqrt
from utils import mean, stddev, calc_max_drawdown, longest_streak, clamp

def random_normal(mu=0.0, sigma=1.0):
    s = sum(random.random() for _ in range(6)) - 3.0
    return mu + sigma * s

def generate_analytics():
    initial_capital = 10000
    num_trades = 220
    trades = []

    start_day = date.today() - timedelta(days=num_trades)
    for i in range(num_trades):
        d = start_day + timedelta(days=i+1)
        is_win = random.random() < 0.55
        ret = clamp(random_normal(0.002, 0.02), -0.045, 0.045)
        signed_ret = abs(ret) if is_win else -abs(ret)
        direction = "long" if random.random() < 0.6 else "short"
        notional = 2000 + random.random() * 3000
        pnl = notional * signed_ret
        trades.append({
            "id": i+1,
            "date": d.isoformat(),
            "direction": direction,
            "returnPct": round(signed_ret*100, 2),
            "pnl": round(pnl, 2),
            "isWin": is_win
        })

    equity_curve, equity = [], initial_capital
    for t in trades:
        equity += t["pnl"]
        equity_curve.append({"t": t["date"], "equity": round(equity, 2)})

    returns = [t["returnPct"]/100 for t in trades]
    wins = sum(t["isWin"] for t in trades)
    losses = len(trades) - wins
    gross_profit = sum(t["pnl"] for t in trades if t["pnl"] > 0)
    gross_loss = sum(t["pnl"] for t in trades if t["pnl"] < 0)

    win_rate = (wins/len(trades))*100
    avg_return = mean(returns) * 100
    profit_factor = gross_profit / abs(gross_loss) if gross_loss else float("inf")
    max_dd_pct = calc_max_drawdown(equity_curve) * 100
    sdev = stddev(returns)
    sharpe = (mean(returns)/sdev * (252 ** 0.5)) if sdev else 0

    final_equity = equity_curve[-1]["equity"]
    net_pl = final_equity - initial_capital
    net_pl_pct = (net_pl/initial_capital)*100

    return {
        "currency": "USD",
        "summary": {
            "winRate": round(win_rate,2),
            "profitFactor": None if profit_factor==float("inf") else round(profit_factor,2),
            "averageReturnPct": round(avg_return,2),
            "maxDrawdownPct": round(max_dd_pct,2),
            "totalTrades": len(trades),
            "winningTrades": wins,
            "losingTrades": losses,
            "longestWinStreak": longest_streak([t["isWin"] for t in trades], True),
            "longestLossStreak": longest_streak([t["isWin"] for t in trades], False),
            "sharpeRatio": round(sharpe,2)
        },
        "plBreakdown": {
            "grossProfit": round(gross_profit,2),
            "grossLoss": round(gross_loss,2),
            "netPL": round(net_pl,2),
            "netPLPct": round(net_pl_pct,2)
        },
        "equityCurve": equity_curve,
        "recent10Trades": list(reversed(trades[-10:]))
    }
