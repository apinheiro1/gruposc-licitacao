import { useQuery } from "@tanstack/react-query";
import { SelectOptionType } from "gruposc-ui";
import ProdutoService from "@/pages/licitacao/checklist/services/ProdutoService";

export const useProdutosLogic = () => {
  const { data: produtos, isLoading, error } = useQuery<SelectOptionType[]>({
    queryKey: ["produtos-all"],
    queryFn: async () => {
      const allProdutos: SelectOptionType[] = [];
      let currentPage = 1;
      let hasNextPage = true;

      while (hasNextPage) {
        const result = await ProdutoService.list({
          pageNumber: currentPage,
          pageSize: 1000,
        });

        if (result.data && result.data.length > 0) {
          const produtosPage = result.data.map((item) => ({
            label: `${item.itemId} - ${item.itemDescricao}`,
            value: item.itemId,
          }));
          allProdutos.push(...produtosPage);
        }

        hasNextPage = result.hasNextPage;
        currentPage++;
      }

      return allProdutos;
    },
  });

  return {
    produtos,
    isLoading,
    error,
  };
};
