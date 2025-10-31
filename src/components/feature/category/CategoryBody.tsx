'use client';

import axios from 'axios';
import Image from 'next/image';
import { useEffect, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AgGrid } from '../../shared';
import { columns } from './CategoryTableDef';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
  imageUrl?: string;
}

export const CategoryBody = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get<Post[]>('https://jsonplaceholder.typicode.com/posts');

        setPosts(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading)
    return (
      <div className="p-4 flex justify-center items-center h-64">
        <div className="text-lg">Loading posts...</div>
      </div>
    );

  if (error)
    return (
      <div className="p-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Error loading data: {error}
        </div>
      </div>
    );

  return (
    <div>
      <AgGrid<Post>
        gridId="posts-grid"
        columnDefs={columns}
        rowData={posts}
        height="700px"
        pagination={true}
        gridOptions={{
          defaultCsvExportParams: {
            fileName: 'categories.csv',
          },
          defaultExcelExportParams: {
            fileName: 'categories.xlsx',
          },
          rowHeight: 80,
        }}
        pageSize={5}
      />

      {isModalOpen && (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedPost?.title && selectedPost.title.substring(0, 20)}
                <Badge variant="default">Active</Badge>
              </DialogTitle>
            </DialogHeader>

            {selectedPost && (
              <div className="space-y-4">
                <div className="flex flex-col gap-4">
                  <Image
                    src="https://i.ibb.co.com/XfRQ1Sxs/panjabi.webp"
                    alt="Panjabi"
                    width={260}
                    height={160}
                    className="rounded"
                  />
                  <div>
                    <h3 className="font-semibold">Detail</h3>
                    <p className="text-sm">{selectedPost.body}</p>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                    Close
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};
