namespace WMM.Common;

public static class IQueryableExtensions
{
    public static IEnumerable<TSource> AppWhereNotNull<TSource>(this IEnumerable<TSource?> source)
         => source.Where(x => x != null)!;
}