namespace WMM.TradeNS;

public enum TradeType
{
    [NoDisplay]
    NotSet,

    [TradeType(isInward: true)]
    Buy,

    [TradeType(isInward: false)]
    SendToProduction,

    [TradeType(isInward: true)]
    ReturnFromProduction,
    
    [TradeType(isInward: true)]
    Produced,

    [TradeType(isInward: false)]
    Sale,

    [TradeType(isInward: false)]
    SendToOffice,

    [TradeType(isInward: true)]
    ReturnFromOffice,
}

[AttributeUsage(AttributeTargets.Field)]
public class TradeTypeAttribute(bool isInward) : Attribute
{
    public bool IsInward => isInward;
}


public static class TradeTypeExtensions
{
    public static TradeTypeAttribute GetTradeTypeAttribute(this TradeType tradeType) =>
        tradeType.GetAttribute<TradeTypeAttribute>() 
        ?? throw new Exception($"{nameof(TradeTypeAttribute)} not found for {tradeType}");
}