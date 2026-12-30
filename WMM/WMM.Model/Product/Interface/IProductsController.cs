using Microsoft.AspNetCore.Mvc;

namespace WMM.ProductNS;

public interface IProductsController
{
    IActionResult SeeProduct(int id);
}