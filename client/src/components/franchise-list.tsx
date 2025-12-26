import { useState } from "react";
import { Link } from "wouter";
import { useFranchises } from "@/hooks/use-franchises";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { MapPin, Building2, Store, Search, Eye, X } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

const typeLabels: Record<string, string> = {
  resort: "리조트",
  hotel: "호텔",
  pension: "펜션",
  restaurant: "음식점",
  bakery: "제과점",
  korean_cuisine: "한정식",
  cafe: "카페",
  dessert: "디저트",
  dried_goods: "건어물",
  seafood: "수산물",
  museum: "박물관",
  art_gallery: "미술관",
  exhibition: "전시관",
  literary_hall: "문학관/촌",
  botanical_garden: "화/수목원",
  campsite: "캠핑장",
  retreat_forest: "휴양림",
  cave: "자연동굴",
  waterfall: "계곡/폭포",
  park_garden: "공원/정원",
  suspension_bridge: "출렁다리",
  cable_car: "케이블카",
  experience_village: "체험마을",
  health_checkup: "건강검진",
  car_repair: "차량수리",
  sports_facility: "체육시설",
  medical_facility: "의료시설",
  hospital_clinic: "병원/의원",
  other: "기타",
};

const typeColors: Record<string, string> = {
  resort: "bg-blue-100 text-blue-700 border-blue-200",
  hotel: "bg-indigo-100 text-indigo-700 border-indigo-200",
  pension: "bg-cyan-100 text-cyan-700 border-cyan-200",
  restaurant: "bg-orange-100 text-orange-700 border-orange-200",
  bakery: "bg-amber-100 text-amber-700 border-amber-200",
  korean_cuisine: "bg-red-100 text-red-700 border-red-200",
  cafe: "bg-yellow-100 text-yellow-700 border-yellow-200",
  dessert: "bg-pink-100 text-pink-700 border-pink-200",
  dried_goods: "bg-stone-100 text-stone-700 border-stone-200",
  seafood: "bg-teal-100 text-teal-700 border-teal-200",
  museum: "bg-purple-100 text-purple-700 border-purple-200",
  art_gallery: "bg-pink-100 text-pink-700 border-pink-200",
  exhibition: "bg-violet-100 text-violet-700 border-violet-200",
  literary_hall: "bg-emerald-100 text-emerald-700 border-emerald-200",
  botanical_garden: "bg-green-100 text-green-700 border-green-200",
  campsite: "bg-lime-100 text-lime-700 border-lime-200",
  retreat_forest: "bg-green-100 text-green-700 border-green-200",
  cave: "bg-slate-100 text-slate-700 border-slate-200",
  waterfall: "bg-sky-100 text-sky-700 border-sky-200",
  park_garden: "bg-emerald-100 text-emerald-700 border-emerald-200",
  suspension_bridge: "bg-zinc-100 text-zinc-700 border-zinc-200",
  cable_car: "bg-neutral-100 text-neutral-700 border-neutral-200",
  experience_village: "bg-rose-100 text-rose-700 border-rose-200",
  health_checkup: "bg-cyan-100 text-cyan-700 border-cyan-200",
  car_repair: "bg-gray-100 text-gray-700 border-gray-200",
  sports_facility: "bg-blue-100 text-blue-700 border-blue-200",
  medical_facility: "bg-red-100 text-red-700 border-red-200",
  hospital_clinic: "bg-rose-100 text-rose-700 border-rose-200",
  other: "bg-gray-100 text-gray-700 border-gray-200",
};

const regions = [
  "전체",
  "춘천시", "원주시", "강릉시", "동해시", "태백시", "속초시", "삼척시",
  "홍천군", "횡성군", "영월군", "평창군", "정선군", "철원군", "화천군",
  "양구군", "인제군", "고성군", "양양군",
  "기타"
];

export function FranchiseList() {
  const [searchName, setSearchName] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("전체");
  const [sortBy, setSortBy] = useState<"recent" | "viewCount">("recent");

  const { data: franchises, isLoading, error } = useFranchises({
    region: selectedRegion === "전체" ? undefined : selectedRegion,
    name: searchName || undefined,
    sortBy,
  });

  const handleClearFilters = () => {
    setSearchName("");
    setSelectedRegion("전체");
    setSortBy("recent");
  };

  const hasActiveFilters = searchName || selectedRegion !== "전체" || sortBy !== "recent";

  if (error) {
    return (
      <div className="p-10 text-center bg-red-50 text-red-600 rounded-2xl border border-red-100">
        데이터를 불러오는데 실패했습니다. 잠시 후 다시 시도해주세요.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter Controls */}
      <div className="bg-card border rounded-xl p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="시설명(상호명)으로 검색..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="pl-10 rounded-xl"
              data-testid="input-search-name"
            />
          </div>

          {/* Region Filter */}
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-full md:w-40 rounded-xl" data-testid="select-filter-region">
              <SelectValue placeholder="지역 선택" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region) => (
                <SelectItem key={region} value={region}>
                  {region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Sort By */}
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as "recent" | "viewCount")}>
            <SelectTrigger className="w-full md:w-40 rounded-xl" data-testid="select-sort-by">
              <SelectValue placeholder="정렬 기준" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">최신순</SelectItem>
              <SelectItem value="viewCount">조회수순</SelectItem>
            </SelectContent>
          </Select>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <Button 
              variant="outline" 
              size="icon" 
              onClick={handleClearFilters}
              className="rounded-xl"
              data-testid="button-clear-filters"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Loading State */}
      {isLoading ? (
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
      ) : !franchises || franchises.length === 0 ? (
        <div className="py-20 text-center space-y-4 bg-muted/30 rounded-3xl border border-dashed border-muted-foreground/20">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto text-muted-foreground">
            <Store className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold text-foreground">
            {hasActiveFilters ? "검색 결과가 없습니다" : "등록된 제휴처가 없습니다"}
          </h3>
          <p className="text-muted-foreground">
            {hasActiveFilters 
              ? "다른 검색 조건으로 다시 시도해보세요." 
              : "상단의 '제휴처 등록' 버튼을 눌러 첫 번째 가맹점을 등록해보세요!"}
          </p>
        </div>
      ) : (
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
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://placehold.co/600x400?text=${encodeURIComponent(item.name)}`;
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-secondary/50 text-muted-foreground">
                      <Store className="w-12 h-12 opacity-20" />
                    </div>
                  )}
                  
                  <div className="absolute top-4 right-4 flex gap-2">
                    {item.ntsBusinessStatusCode && (
                      <Badge 
                        className={`px-3 py-1 text-xs font-medium shadow-sm backdrop-blur-md border-none ${
                          item.ntsBusinessStatusCode === "01" 
                            ? "bg-green-500/90 text-white" 
                            : item.ntsBusinessStatusCode === "02" 
                              ? "bg-yellow-500/90 text-white" 
                              : item.ntsBusinessStatusCode === "03" 
                                ? "bg-red-500/90 text-white"
                                : "bg-white/90 text-black"
                        }`}
                      >
                        {item.ntsBusinessStatusCode === "01" ? "계속" : item.ntsBusinessStatusCode === "02" ? "휴업" : item.ntsBusinessStatusCode === "03" ? "폐업" : item.ntsBusinessStatus || "미확인"}
                      </Badge>
                    )}
                    {!item.ntsBusinessStatusCode && (
                      <Badge className="px-3 py-1 text-xs font-medium shadow-sm backdrop-blur-md bg-gray-400/90 text-white border-none">
                        미확인
                      </Badge>
                    )}
                  </div>
                  
                  {/* View Count */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 text-white text-xs">
                    <Eye className="w-3 h-3" />
                    <span>{item.viewCount || 0}</span>
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start mb-2 gap-2 flex-wrap">
                    <Badge variant="outline" className={`${typeColors[item.facilityType] || typeColors.other} border bg-opacity-50`}>
                      {typeLabels[item.facilityType] || "기타"}
                    </Badge>
                    {item.region && (
                      <Badge variant="secondary" className="text-xs">
                        {item.region}
                      </Badge>
                    )}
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
                  <Link 
                    href={`/franchise/${item.id}`}
                    className="w-full inline-block py-2.5 rounded-xl bg-secondary/50 hover:bg-secondary text-sm font-medium transition-colors text-foreground text-center"
                    data-testid={`link-franchise-detail-${item.id}`}
                  >
                    상세 정보 보기
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
