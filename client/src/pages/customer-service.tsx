import { Link } from "wouter";
import { Sparkles, Mail, Phone, MapPin, Building } from "lucide-react";
import { Card } from "@/components/ui/card";
import { FranchiseRegistrationDialog } from "@/components/franchise-registration-dialog";

export default function CustomerService() {
  const faqs = [
    {
      question: "제휴처 등록은 무료인가요?",
      answer: "네, 강원생활도민증 제휴처의 모든 서비스는 무료입니다.",
    },
    {
      question: "등록된 정보를 수정하려면 어떻게 하나요?",
      answer: "고객센터에 문의하시면 빠르게 수정해드립니다.",
    },
    {
      question: "이미지 업로드는 어떻게 하나요?",
      answer: "제휴처 등록 시 이미지 URL을 입력하거나 업로드할 수 있습니다.",
    },
    {
      question: "사업자등록번호는 왜 필요한가요?",
      answer: "정확한 사업 정보 관리를 위해 필요합니다.",
    },
  ];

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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            고객센터
          </h2>
          <p className="text-xl text-muted-foreground">
            언제든 편하게 문의해주세요. 최대한 빠르게 답변하겠습니다.
          </p>
        </div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="p-8 flex flex-col items-center text-center">
            <Building className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-bold text-foreground mb-2">담당부서</h3>
            <p className="text-muted-foreground">강원특별자치도 지역소멸대응정책관</p>
          </Card>
          <Card className="p-8 flex flex-col items-center text-center">
            <Phone className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-bold text-foreground mb-2">전화</h3>
            <p className="text-muted-foreground">033-249-2253</p>
          </Card>
          <Card className="p-8 flex flex-col items-center text-center">
            <Mail className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-bold text-foreground mb-2">이메일</h3>
            <p className="text-muted-foreground">cheol6953@korea.kr</p>
          </Card>
          <Card className="p-8 flex flex-col items-center text-center">
            <MapPin className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-bold text-foreground mb-2">주소</h3>
            <p className="text-muted-foreground">강원특별자치도 춘천시 중앙로 1 제2별관 5층</p>
          </Card>
        </div>

        {/* FAQ Section */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-8">
            자주 묻는 질문
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-card border rounded-lg p-6">
                <h4 className="font-semibold text-foreground mb-2">
                  {faq.question}
                </h4>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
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
