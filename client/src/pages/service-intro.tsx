import { Link } from "wouter";
import { ArrowRight, Sparkles, UserPlus, CreditCard, Store, BadgePercent, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FranchiseRegistrationDialog } from "@/components/franchise-registration-dialog";

export default function ServiceIntro() {
  const discountSteps = [
    {
      icon: UserPlus,
      title: "모바일 강원생활도민증",
      subtitle: "가입",
    },
    {
      icon: CreditCard,
      title: "이젠 나도",
      subtitle: "강원특별자치 도민!",
    },
    {
      icon: Store,
      title: "제휴처에서",
      subtitle: "도민증을 보여주세요!",
    },
    {
      icon: BadgePercent,
      title: "할인적용!",
      subtitle: "다양한 혜택을 누리세요",
    },
  ];

  const relatedSites = [
    { name: "고향사랑e음", url: "https://ilovegohyang.go.kr/" },
    { name: "강원방문의 해", url: "https://visitgw2526.kr/" },
    { name: "강원사람 온", url: "https://mygangwon.kr/gangwon-on" },
    { name: "강원워케이션", url: "https://worcation.co.kr/gw" },
    { name: "그린대로(강원)", url: "https://gangwon.greendaero.go.kr/" },
    { name: "웰촌", url: "https://www.welchon.com/" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 backdrop-blur-md bg-white/80 supports-[backdrop-filter]:bg-white/60">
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

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              제도 소개
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              <span className="text-primary">강원생활도민</span> 제도소개
            </h2>
            <p className="text-xl text-muted-foreground mb-4">
              쉽고, 빠르고, 간편한 강원생활도민 전용 <strong className="text-foreground">초대장을 확인하세요!</strong>
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-card border rounded-lg p-8 md:p-12 text-center">
            <p className="text-lg text-muted-foreground mb-6">
              강원자치도에서 언제든 행복한 추억을 만들 수 있는<br />
              내 생활의 또 다른 방법, <strong className="text-foreground text-xl">강원생활도민증!</strong>
            </p>
            
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-8">
              <p className="text-muted-foreground mb-4">
                <strong className="text-foreground">인구소멸 위기에 대응하기 위해 만든 강원생활도민증</strong>은<br />
                요기조기에 마련한 강원자치도의 명소에서 보내는 초대장입니다.
              </p>
              <p className="text-lg font-medium text-foreground">
                쉽고, 빠르고, 간편하게 강원생활도민 전용 혜택을 이용해보세요.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://easy.gwd.go.kr/dg/member/join" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="gap-2">
                  강원생활도민증 발급하기
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <Link href="/find-franchise">
                <Button size="lg" variant="outline" className="gap-2">
                  제휴처 목록 바로가기
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How to Get Discount Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            모바일 강원생활도민증으로 <span className="text-primary">할인 받는 법</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {discountSteps.map((step, idx) => (
              <Card key={idx} className="p-6 text-center relative">
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </div>
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-bold text-foreground mb-1">{step.title}</h4>
                <p className="text-sm text-muted-foreground">{step.subtitle}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            제휴처 등록 안내
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "쉬운 등록",
                description: "간단한 정보 입력만으로 제휴처를 등록할 수 있습니다. 사업자등록번호로 자동 검증됩니다.",
              },
              {
                title: "효과적인 관리",
                description: "등록된 제휴처 정보를 한 곳에서 체계적으로 관리하고 조회수를 확인하세요.",
              },
              {
                title: "시설별 분류",
                description: "박물관, 미술관, 음식점 등 29개 시설유형별로 분류되어 검색이 편합니다.",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="p-8">
                <h4 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-12 text-center">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              지금 바로 제휴처를 등록하세요
            </h3>
            <p className="text-muted-foreground mb-8 text-lg">
              강원생활도민증 회원들에게 사업장을 알리고 더 많은 고객을 만날 수 있습니다.
            </p>
            <Link href="/">
              <Button size="lg" className="gap-2">
                제휴처 등록하기
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Related Sites */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            유관사이트
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {relatedSites.map((site, idx) => (
              <a
                key={idx}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card border rounded-lg p-4 text-center hover-elevate transition-all"
              >
                <span className="text-sm font-medium text-foreground flex items-center justify-center gap-1">
                  {site.name}
                  <ExternalLink className="w-3 h-3 text-muted-foreground" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground">
            © 2024 강원생활도민증 제휴처. All rights reserved.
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
