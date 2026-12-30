namespace WMM.ProductNS;

public interface IUnitOfMeasureLoader
{
    Task<UnitOfMeasure> GetUnitOfMeasure(int id);
}
