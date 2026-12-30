using Microsoft.AspNetCore.Mvc;

namespace WMM.ProductNS;

public interface IUnitOfMeasuresController
{
    IActionResult SeeUnitOfMeasure(int id);
}
