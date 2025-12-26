import { Link } from "wouter";
import { useFranchises } from "@/hooks/use-franchises";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building2, Store } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

const typeLabels: Record<string, string> = {
  museum: "박물관",
  art_gallery: "미술관",
  restaurant: "음식점",
  cafe: "카페",
  other: "기타",
};

const typeColors: Record<string, string> = {
  museum: "bg-purple-100 text-purple-700 border-purple-200",
  art_gallery: "bg-pink-100 text-pink-700 border-pink-200",
  restaurant: "bg-orange-100 text-orange-700 border-orange-200",
  cafe: "bg-amber-100 text-amber-700 border-amber-200",
  other: "bg-gray-100 text-gray-700 border-gray-200",
};

export function FranchiseList() {
  const { data: franchises, isLoading, error } = useFranchises();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="overflow-hidden rounded-2xl border-none shadow-sm">
            <div className="h-48 bg-muted animate-pulse" />
            <div className="p-6 space-y-3">
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 text-center bg-red-50 text-red-600 rounded-2xl border border-red-100">
        데이터를 불러오는데 실패했습니다. 잠시 후 다시 시도해주세요.
      </div>
    );
  }

  if (!franchises || franchises.length === 0) {
    return (
      <div className="py-20 text-center space-y-4 bg-muted/30 rounded-3xl border border-dashed border-muted-foreground/20">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto text-muted-foreground">
          <Store className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-semibold text-foreground">등록된 제휴처가 없습니다</h3>
        <p className="text-muted-foreground">
          상단의 '제휴처 등록' 버튼을 눌러 첫 번째 가맹점을 등록해보세요!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {franchises.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <Card className="group h-full flex flex-col overflow-hidden rounded-2xl border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300">
            {/* Image Section */}
            <div className="relative h-48 bg-muted overflow-hidden">
              {item.imageUrl ? (
                <>
                  {/* Descriptive comment for dynamic/user image */}
                  {/* User provided franchise image */}
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/600x400?text=${encodeURIComponent(item.name)}`;
                    }}
                  />
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-secondary/50 text-muted-foreground">
                  <Store className="w-12 h-12 opacity-20" />
                </div>
              )}
              
              <div className="absolute top-4 right-4">
                <Badge className={`px-3 py-1 text-xs font-medium shadow-sm backdrop-blur-md bg-white/90 text-black border-none`}>
                  {item.businessStatus}
                </Badge>
              </div>
            </div>

            <CardHeader className="pb-2">
              <div className="flex justify-between items-start mb-2">
                <Badge variant="outline" className={`${typeColors[item.facilityType]} border bg-opacity-50`}>
                  {typeLabels[item.facilityType] || "기타"}
                </Badge>
              </div>
              <CardTitle className="text-xl font-bold truncate group-hover:text-primary transition-colors">
                {item.name}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-3 flex-grow">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary/70" />
                <span className="line-clamp-2">{item.location}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground/70 bg-muted/50 p-2 rounded-lg">
                <Building2 className="w-3 h-3" />
                <span>사업자 번호: {item.businessRegistrationNumber}</span>
              </div>
            </CardContent>
            
            <CardFooter className="pt-0 pb-6 px-6">
              <Link href={`/franchise/${item.id}`}>
                <a className="w-full inline-block py-2.5 rounded-xl bg-secondary/50 hover:bg-secondary text-sm font-medium transition-colors text-foreground text-center">
                  상세 정보 보기
                </a>
              </Link>
            </CardFooter>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
