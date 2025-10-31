import { Button } from "@/components/ui";
import { ICellRendererParams } from "ag-grid-community";

export const ViewButtonRenderer = (params: ICellRendererParams<any>) => {
  return (
    <Button
      onClick={() => {
        // ✅ Fully typed: params.data is Post
        console.log('Params clicked:', params);
        // setSelectedPost(params.data ?? null);
        // setIsModalOpen(true);
      }}
      variant="outline"
      size="sm"
    >
      View
    </Button>
  );
};
