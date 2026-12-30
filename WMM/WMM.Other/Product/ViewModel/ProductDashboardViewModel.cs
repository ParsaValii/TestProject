namespace WMM.ProductNS;

public class ProductDashboardViewModel
{
    public IRichTable<Product>? RichTable { get; set; }

    public Product? Selected { get; set; }
}
