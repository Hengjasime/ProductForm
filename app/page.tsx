import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/lib/button";
import { Angry, Truck } from "lucide-react"; // Added missing icon imports
import { PostResponse } from "@/lib/post";
import LoadingCard from "@/lib/LoadingCard";

export default function Home() {
  return (
    <div className="p-8 space-y-8">
      {/* Centered Button Section */}
      <div className="flex justify-center items-center gap-4">
        <Button variant="destructive">
          <Angry className="mr-2 h-4 w-4" /> Angry
        </Button>
        
        <Button variant="outline">
          <Truck className="mr-2 h-4 w-4" /> Truck
        </Button>
      </div>

      {/* Main Card Section */}
      {/* <Card className="w-[400px] mt-10 mx-auto">
        <CardHeader>
          <CardTitle>Chimi សួស្តី</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            This is a default description inside the Card component.
          </CardDescription>
        </CardContent>
      </Card> */}
      <LoadingCard />
    </div>

    
  );
}