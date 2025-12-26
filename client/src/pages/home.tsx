import { Link } from "wouter";
import { FranchiseList } from "@/components/franchise-list";
import { FranchiseRegistrationDialog } from "@/components/franchise-registration-dialog";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Hero / Header Section */}
      <header className="bg-white border-b sticky top-0 z-10 backdrop-blur-md bg-white/80 supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground font-display">
              강원생활도민증 <span className="text-primary">제휴처</span>
            </h1>
          </Link>
          
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground mr-4">
              <Link href="/service-intro" className="hover:text-foreground transition-colors">
                서비스 소개
              </Link>
              <Link href="/" className="hover:text-foreground transition-colors">
                제휴처 등록
              </Link>
              <Link href="/find-franchise" className="hover:text-foreground transition-colors">
                가맹점 찾기
              </Link>
              <Link href="/customer-service" className="hover:text-foreground transition-colors">
                고객센터
              </Link>
            </nav>
            {/* The prominent action button requested */}
            <FranchiseRegistrationDialog />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Page Title Section */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              강원생활도민증 제휴처 목록
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              모바일 강원생활도민증은 요기조기에 마련한 강원자치도의 명소에서 보내는 초대장 입니다. 
              제휴처에 비치된 QR인증 후 로그인하면 강원생활도민증이 자동으로 표출됩니다. 제휴처에 제시하면 해당되는 할인 혜택을 받을 수 있습니다.
            </p>
          </div>
          
          {/* Stats or Filter could go here */}
          <div className="hidden md:block">
            <div className="flex gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                전체 보기
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground hover:bg-muted/80 cursor-pointer transition-colors">
                박물관
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground hover:bg-muted/80 cursor-pointer transition-colors">
                맛집
              </span>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <FranchiseList />
        
      </main>

      {/* Footer */}
      <footer className="border-t bg-card py-12 mt-20">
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
