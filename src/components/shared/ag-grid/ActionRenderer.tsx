import { Button } from '@/components/ui';
import { Eye, Pencil, Trash } from 'lucide-react';

type ActionRendererProps = {
  onView: (data: any) => void;
  onEdit: (data: any) => void;
  onDelete: (data: any) => void;
  data: any;
};

export const ActionRenderer = ({ onView, onEdit, onDelete, data }: ActionRendererProps) => {
  return (
    <div className="w-full h-full flex gap-x-[7px] items-center">
      <Button
        onClick={() => {
          onView(data);
        }}
        variant="outline"
        size="sm"
      >
        <Eye />
      </Button>
      <Button
        onClick={() => {
          onEdit(data);
        }}
        variant="outline"
        size="sm"
      >
        <Pencil />
      </Button>
      <Button
        onClick={() => {
          onDelete(data);
        }}
        variant="outline"
        size="sm"
      >
        <Trash />
      </Button>
    </div>
  );
};
