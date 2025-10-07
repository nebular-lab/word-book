"use client";

import { SquarePen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Word } from "@/lib/schema/words";

import { DeleteWordButton } from "./delete-word-button";

export function WordsTable({ data }: { data: Word[] }) {
  const hasData = data.length > 0;

  return (
    <div className="overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>英語</TableHead>
            <TableHead>日本語</TableHead>
            <TableHead>作成者</TableHead>
            <TableHead>画像</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {hasData ? (
            data.map((word) => (
              <TableRow key={word.id}>
                <TableCell>{word.title}</TableCell>
                <TableCell>{word.description}</TableCell>
                <TableCell>{word.author}</TableCell>
                <TableCell>
                  {word.imageUrl && (
                    <Image
                      src={word.imageUrl.url}
                      alt={word.title}
                      width={56}
                      height={56}
                      className="size-14 rounded-md object-cover"
                    />
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button asChild size="icon" variant="outline">
                      <Link href={`/${word.id}`}>
                        <SquarePen />
                      </Link>
                    </Button>
                    <DeleteWordButton wordId={word.id} />
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5} className="py-10 text-center text-sm">
                単語が見つかりませんでした。
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
