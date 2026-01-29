import PostCard from "@/components/PostCard";
import { Button } from "@/lib/button";
import { PostResponse } from "@/lib/post";
import { Angry, BitcoinIcon } from "lucide-react";
import Link from "next/link";

export default async function Dashboard() {
  return(
    <div className="flex justify-center items-center">
      <Button 
        variant="destructive">
          <BitcoinIcon/>
          
        </Button>
    </div>
  )
}