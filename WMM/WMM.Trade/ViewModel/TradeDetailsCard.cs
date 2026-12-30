namespace WMM.TradeNS;

[CardContainer]
public enum TradeDetailsCard
{
    [Card]
    Options,

    [Card(Icon = "fa fa-cube", Sense = Sense.Success)]
    Products,

    [Card]
    Events,
}
