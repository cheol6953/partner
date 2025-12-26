import { Link } from "wouter";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServiceIntro() {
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            서비스 소개
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl">
            FranchiseHub는 문화 시설과 음식점이 함께하는 플랫폼입니다.
            다양한 제휴처들을 쉽게 등록하고 관리하세요.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "쉬운 등록",
              description: "간단한 정보 입력만으로 제휴처를 등록할 수 있습니다.",
            },
            {
              title: "효과적인 관리",
              description: "등록된 제휴처 정보를 한 곳에서 체계적으로 관리하세요.",
            },
            {
              title: "시설별 분류",
              description: "박물관, 미술관, 음식점 등 시설유형별로 분류되어 검색이 편합니다.",
            },
          ].map((feature, idx) => (
            <div key={idx} className="bg-card border rounded-lg p-8">
              <h3 className="text-xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-12 text-center">
          <h3 className="text-3xl font-bold text-foreground mb-4">
            지금 바로 시작하세요
          </h3>
          <p className="text-muted-foreground mb-8 text-lg">
            제휴처 등록으로 더 많은 고객을 만날 수 있습니다.
          </p>
          <Link href="/">
            <a className="inline-block">
              <Button className="gap-2">
                제휴처 등록하기
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
          </Link>
        </div>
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
