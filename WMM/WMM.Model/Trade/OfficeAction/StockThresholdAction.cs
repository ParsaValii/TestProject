namespace WMM.TradeNS;

public enum StockThresholdAction
{
    NotSet,

    [ForEventOnly]
    [Create]
    CreateStockThresholdByCreatePage,

    [OfficeActionMannerContainer(typeof(IStockThresholdMannerContainer))]
    [Edit]
    [OptionsCard]
    [StockThresholdAction(
        AsLink = true,
        ButtonOrder = 50
    )]
    EditStockThreshold,
}

public interface IStockThresholdMannerContainer : IOfficeActionMannerContainer;

public class StockThresholdActionAttribute : OfficeActionAttribute<StockThreshold, StockThresholdAction, StockThresholdLifeCycle>;
