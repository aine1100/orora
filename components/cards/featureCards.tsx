import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"
export default function FeatureCard({featureImage,featureTitle,featureDescription}: {featureImage: React.ReactNode,featureTitle: string,featureDescription: string}) {
  return (
    <div className="w-full p-6 flex justify-center">
      <Card className="w-48">
        <CardContent className="p-3">
          <div className="aspect-square rounded-md bg-gray-100 mb-2">
            <div className="flex items-center justify-center h-full text-muted-foreground text-xs">
           {featureImage}
            </div>
          </div>
          <CardTitle className="text-sm mb-1">{featureTitle}</CardTitle>
          <CardDescription className="text-xs mb-2 line-clamp-2">
         {featureDescription}
          </CardDescription>
                    <div className="flex items-center justify-between">
            <button  className="px-2 py-1 h-7 text-sm bg-green-950 ">Learn More</button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}