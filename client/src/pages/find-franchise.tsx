import { Link } from "wouter";
import { Sparkles } from "lucide-react";
import { FranchiseList } from "@/components/franchise-list";

export default function FindFranchise() {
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            등록된 제휴처 목록
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            다양한 문화 시설과 맛집들이 여러분과의 제휴를 기다리고 있습니다.
            원하는 시설을 찾아보세요.
          </p>
        </div>

        {/* Content Grid */}
        <FranchiseList />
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
