import { Link, useRoute } from "wouter";
import { Sparkles, ArrowLeft, MapPin, FileText } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

const facilityTypeLabel: Record<string, string> = {
  museum: "박물관",
  art_gallery: "미술관",
  restaurant: "음식점",
  cafe: "카페",
  other: "기타",
};

export default function FranchiseDetail() {
  const [isMatch, params] = useRoute("/franchise/:id");
  const franchiseId = params?.id;

  const { data: franchise, isLoading } = useQuery({
    queryKey: ["/api/franchises", franchiseId],
    queryFn: async () => {
      const response = await fetch(`/api/franchises`);
      if (!response.ok) throw new Error("Failed to fetch franchises");
      const franchises = await response.json();
      return franchises.find((f: any) => f.id === parseInt(franchiseId));
    },
    enabled: !!franchiseId,
  });

  if (!isMatch) return null;

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10 backdrop-blur-md bg-white/80 supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="bg-primary/10 p-2 rounded-lg">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Franchise<span className="text-primary">Hub</span>
              </h1>
            </a>
          </Link>
          
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground mr-4">
              <Link href="/service-intro">
                <a className="hover:text-foreground transition-colors">서비스 소개</a>
              </Link>
              <Link href="/find-franchise">
                <a className="hover:text-foreground transition-colors">가맹점 찾기</a>
              </Link>
              <Link href="/customer-service">
                <a className="hover:text-foreground transition-colors">고객센터</a>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link href="/find-franchise">
          <a className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            <span>가맹점 목록으로 돌아가기</span>
          </a>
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
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {facilityTypeLabel[franchise.facilityType] || franchise.facilityType}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                  {franchise.businessStatus || "운영 중"}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                {franchise.name}
              </h1>
            </div>

            {/* Content Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Image */}
              {franchise.imageUrl && (
                <div className="bg-muted rounded-lg overflow-hidden aspect-square">
                  <img
                    src={franchise.imageUrl}
                    alt={franchise.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Details */}
              <div className="space-y-6">
                <div className="bg-card border rounded-lg p-6">
                  <div className="flex items-start gap-4 mb-4">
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
                  <div className="flex items-start gap-4 mb-4">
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

                <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                  <h3 className="font-semibold text-foreground mb-2">
                    사업자상태
                  </h3>
                  <p className="text-muted-foreground">
                    {franchise.businessStatus}
                  </p>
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
              <a>
                <Button>가맹점 목록으로</Button>
              </a>
            </Link>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t bg-card py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground">
            © 2024 FranchiseHub. All rights reserved.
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
