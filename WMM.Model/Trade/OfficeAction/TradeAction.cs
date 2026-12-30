namespace WMM.TradeNS;

public enum TradeAction
{
    NotSet,

    [ForEventOnly]
    [Create]
    CreateTradeByCreatePage,
}

public interface ITradeMannerContainer : IOfficeActionMannerContainer;

public class TradeActionAttribute : OfficeActionAttribute<Trade, TradeAction, TradeLifeCycle>;