namespace WMM.TradeNS;

public class StocksViewModel
{
    public required IReadOnlyList<Place> Depots { get; init; }

    public required IReadOnlyList<ProductRow> Products { get; init; }

    public class ProductRow
    {
        public required Product Product { get; init; }

        public required IReadOnlyDictionary<int, double> AmountsByDepot { get; init; }
    }
}
