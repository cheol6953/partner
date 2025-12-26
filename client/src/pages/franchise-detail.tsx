import { useEffect, useRef } from "react";
import { Link, useRoute } from "wouter";
import { Sparkles, ArrowLeft, MapPin, FileText, Eye, Globe, CheckCircle, XCircle, Clock, AlertCircle } from "lucide-react";
import { useFranchise, useIncrementViewCount } from "@/hooks/use-franchises";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FranchiseRegistrationDialog } from "@/components/franchise-registration-dialog";

const facilityTypeLabel: Record<string, string> = {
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

export default function FranchiseDetail() {
  const [isMatch, params] = useRoute("/franchise/:id");
  const franchiseId = params?.id;
  const incrementViewCount = useIncrementViewCount();
  const viewCountIncremented = useRef(false);

  const { data: franchise, isLoading } = useFranchise(franchiseId);

  useEffect(() => {
    if (franchiseId && franchise && !viewCountIncremented.current) {
      viewCountIncremented.current = true;
      incrementViewCount.mutate(parseInt(franchiseId));
    }
  }, [franchiseId, franchise?.id]);

  if (!isMatch) return null;

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10 backdrop-blur-md bg-white/80 supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              강원생활도민증 <span className="text-primary">제휴처</span>
            </h1>
          </Link>
          
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground mr-4 items-center">
              <Link href="/service-intro" className="hover:text-foreground transition-colors">
                서비스 소개
              </Link>
              <FranchiseRegistrationDialog />
              <Link href="/find-franchise" className="hover:text-foreground transition-colors">
                가맹점 찾기
              </Link>
              <Link href="/customer-service" className="hover:text-foreground transition-colors">
                고객센터
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link href="/find-franchise" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          <span>가맹점 목록으로 돌아가기</span>
        </Link>

        {isLoading ? (
          <div className="space-y-8">
            <Skeleton className="h-12 w-3/4" />
            <div className="grid md:grid-cols-2 gap-8">
              <Skeleton className="h-64 rounded-lg" />
              <div className="space-y-4">
                <Skeleton className="h-20" />
                <Skeleton className="h-20" />
                <Skeleton className="h-20" />
              </div>
            </div>
          </div>
        ) : franchise ? (
          <div>
            {/* Title */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <Badge className="bg-primary/10 text-primary border-none">
                  {facilityTypeLabel[franchise.facilityType] || franchise.facilityType}
                </Badge>
                {/* NTS verified status badge */}
                {franchise.ntsBusinessStatusCode ? (
                  <Badge 
                    className={`gap-1 border-none ${
                      franchise.ntsBusinessStatusCode === "01" 
                        ? "bg-green-500 text-white" 
                        : franchise.ntsBusinessStatusCode === "02" 
                          ? "bg-yellow-500 text-white" 
                          : franchise.ntsBusinessStatusCode === "03" 
                            ? "bg-red-500 text-white"
                            : "bg-gray-500 text-white"
                    }`}
                  >
                    {franchise.ntsBusinessStatusCode === "01" ? <CheckCircle className="w-3 h-3" /> : 
                     franchise.ntsBusinessStatusCode === "02" ? <Clock className="w-3 h-3" /> : 
                     franchise.ntsBusinessStatusCode === "03" ? <XCircle className="w-3 h-3" /> : 
                     <AlertCircle className="w-3 h-3" />}
                    {franchise.ntsBusinessStatusCode === "01" ? "계속" : 
                     franchise.ntsBusinessStatusCode === "02" ? "휴업" : 
                     franchise.ntsBusinessStatusCode === "03" ? "폐업" : "미확인"}
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="gap-1 bg-gray-100 text-gray-600 border-none">
                    <AlertCircle className="w-3 h-3" />
                    미확인
                  </Badge>
                )}
                {franchise.region && (
                  <Badge variant="outline" className="gap-1">
                    <Globe className="w-3 h-3" />
                    {franchise.region}
                  </Badge>
                )}
                <Badge variant="outline" className="gap-1 text-muted-foreground">
                  <Eye className="w-3 h-3" />
                  조회수 {franchise.viewCount || 0}
                </Badge>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                {franchise.name}
              </h1>
            </div>

            {/* Content Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Image */}
              {franchise.imageUrl ? (
                <div className="bg-muted rounded-lg overflow-hidden aspect-square">
                  <img
                    src={franchise.imageUrl}
                    alt={franchise.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="bg-muted rounded-lg overflow-hidden aspect-square flex items-center justify-center">
                  <span className="text-muted-foreground">이미지 없음</span>
                </div>
              )}

              {/* Details */}
              <div className="space-y-6">
                <div className="bg-card border rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        소재지
                      </h3>
                      <p className="text-muted-foreground">
                        {franchise.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-card border rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <FileText className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        사업자등록번호
                      </h3>
                      <p className="text-muted-foreground font-mono">
                        {franchise.businessRegistrationNumber}
                      </p>
                    </div>
                  </div>
                </div>

                {/* NTS Verified Info */}
                <div className={`border rounded-lg p-6 ${
                  franchise.ntsBusinessStatusCode === "01" 
                    ? "bg-green-50 border-green-200" 
                    : franchise.ntsBusinessStatusCode === "02" 
                      ? "bg-yellow-50 border-yellow-200" 
                      : franchise.ntsBusinessStatusCode === "03" 
                        ? "bg-red-50 border-red-200"
                        : "bg-gray-50 border-gray-200"
                }`}>
                  <h3 className="font-semibold text-foreground mb-3">
                    국세청 확인 정보
                  </h3>
                  {franchise.ntsBusinessStatusCode ? (
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">사업자상태:</span>
                        <span className={`font-medium ${
                          franchise.ntsBusinessStatusCode === "01" ? "text-green-700" :
                          franchise.ntsBusinessStatusCode === "02" ? "text-yellow-700" :
                          franchise.ntsBusinessStatusCode === "03" ? "text-red-700" : ""
                        }`}>
                          {franchise.ntsBusinessStatus || (
                            franchise.ntsBusinessStatusCode === "01" ? "계속사업자" :
                            franchise.ntsBusinessStatusCode === "02" ? "휴업자" :
                            franchise.ntsBusinessStatusCode === "03" ? "폐업자" : "확인불가"
                          )}
                        </span>
                      </div>
                      {franchise.ntsTaxType && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">과세유형:</span>
                          <span className="font-medium">{franchise.ntsTaxType}</span>
                        </div>
                      )}
                      {franchise.ntsEndDate && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">폐업일자:</span>
                          <span className="font-medium">{franchise.ntsEndDate}</span>
                        </div>
                      )}
                      {franchise.ntsVerifiedAt && (
                        <div className="flex justify-between text-xs text-muted-foreground/70 pt-2 border-t mt-2">
                          <span>확인일시:</span>
                          <span>{new Date(franchise.ntsVerifiedAt).toLocaleString("ko-KR")}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm">
                      아직 국세청 정보가 확인되지 않았습니다.
                    </p>
                  )}
                </div>

                <Button variant="default" className="w-full">
                  제휴 문의하기
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              제휴처를 찾을 수 없습니다
            </h2>
            <p className="text-muted-foreground mb-8">
              요청하신 제휴처 정보가 없습니다.
            </p>
            <Link href="/find-franchise">
              <Button>가맹점 목록으로</Button>
            </Link>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t bg-card py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground">
            © 2025 강원생활도민증 제휴처. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">이용약관</a>
            <a href="#" className="hover:text-foreground">개인정보처리방침</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
