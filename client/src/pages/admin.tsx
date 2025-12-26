import { useState, useRef } from "react";
import { Link } from "wouter";
import { Sparkles, RefreshCw, CheckCircle, XCircle, Clock, AlertCircle, Shield, Upload, FileSpreadsheet } from "lucide-react";
import { useFranchises } from "@/hooks/use-franchises";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { FranchiseRegistrationDialog } from "@/components/franchise-registration-dialog";

export default function Admin() {
  const { data: franchises, isLoading } = useFranchises();
  const { toast } = useToast();
  const [verifyingId, setVerifyingId] = useState<number | null>(null);
  const [verifyingAll, setVerifyingAll] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleVerifySingle = async (id: number) => {
    setVerifyingId(id);
    try {
      const res = await fetch(`/api/franchises/${id}/verify`, {
        method: "POST",
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "확인 실패");
      }
      
      const data = await res.json();
      toast({
        title: "확인 완료",
        description: `사업자 상태: ${data.verification.b_stt || "확인됨"}`,
      });
      
      queryClient.invalidateQueries({ queryKey: ["/api/franchises"] });
    } catch (error) {
      toast({
        title: "확인 실패",
        description: error instanceof Error ? error.message : "오류가 발생했습니다",
        variant: "destructive",
      });
    } finally {
      setVerifyingId(null);
    }
  };

  const handleVerifyAll = async () => {
    setVerifyingAll(true);
    try {
      const res = await fetch("/api/admin/verify-all", {
        method: "POST",
      });
      
      if (!res.ok) {
        throw new Error("일괄 확인 실패");
      }
      
      const data = await res.json();
      const successCount = data.results.filter((r: { success: boolean }) => r.success).length;
      const failCount = data.results.filter((r: { success: boolean }) => !r.success).length;
      
      toast({
        title: "일괄 확인 완료",
        description: `성공: ${successCount}건, 실패: ${failCount}건`,
      });
      
      queryClient.invalidateQueries({ queryKey: ["/api/franchises"] });
    } catch (error) {
      toast({
        title: "일괄 확인 실패",
        description: "오류가 발생했습니다",
        variant: "destructive",
      });
    } finally {
      setVerifyingAll(false);
    }
  };

  const handleExcelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const base64 = (event.target?.result as string).split(",")[1];
          
          const res = await fetch("/api/admin/upload-excel", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ data: base64 }),
          });

          if (!res.ok) {
            throw new Error("업로드 실패");
          }

          const result = await res.json();
          toast({
            title: "엑셀 업로드 완료",
            description: `성공: ${result.success}건, 실패: ${result.failed}건`,
          });

          queryClient.invalidateQueries({ queryKey: ["/api/franchises"] });
        } catch (error) {
          toast({
            title: "업로드 실패",
            description: error instanceof Error ? error.message : "오류가 발생했습니다",
            variant: "destructive",
          });
        } finally {
          setUploading(false);
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setUploading(false);
      toast({
        title: "파일 읽기 실패",
        description: "파일을 읽을 수 없습니다",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = (statusCode: string | null | undefined) => {
    if (!statusCode) {
      return (
        <Badge variant="secondary" className="gap-1 bg-gray-100 text-gray-600">
          <AlertCircle className="w-3 h-3" />
          미확인
        </Badge>
      );
    }
    
    switch (statusCode) {
      case "01":
        return (
          <Badge className="gap-1 bg-green-500 text-white border-none">
            <CheckCircle className="w-3 h-3" />
            계속
          </Badge>
        );
      case "02":
        return (
          <Badge className="gap-1 bg-yellow-500 text-white border-none">
            <Clock className="w-3 h-3" />
            휴업
          </Badge>
        );
      case "03":
        return (
          <Badge className="gap-1 bg-red-500 text-white border-none">
            <XCircle className="w-3 h-3" />
            폐업
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary" className="gap-1">
            <AlertCircle className="w-3 h-3" />
            {statusCode}
          </Badge>
        );
    }
  };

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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-8 h-8 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                관리자 페이지
              </h2>
            </div>
            <p className="text-muted-foreground text-lg">
              등록된 제휴처의 사업자등록번호를 국세청 API로 확인합니다.
            </p>
          </div>
          
          <div className="flex gap-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleExcelUpload}
              accept=".xlsx,.xls"
              className="hidden"
              data-testid="input-excel-file"
            />
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              variant="outline"
              className="gap-2"
              data-testid="button-upload-excel"
            >
              {uploading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <FileSpreadsheet className="w-4 h-4" />
              )}
              {uploading ? "업로드 중..." : "엑셀 업로드"}
            </Button>
            <Button
              onClick={handleVerifyAll}
              disabled={verifyingAll || isLoading}
              className="gap-2"
              data-testid="button-verify-all"
            >
              <RefreshCw className={`w-4 h-4 ${verifyingAll ? "animate-spin" : ""}`} />
              {verifyingAll ? "확인 중..." : "전체 일괄 확인"}
            </Button>
          </div>
        </div>

        {/* Excel Upload Info */}
        <Card className="p-4 mb-8 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
          <div className="flex items-start gap-3">
            <FileSpreadsheet className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-1">엑셀 파일 업로드 안내</h4>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                엑셀 파일은 다음 열 순서로 작성해주세요: <strong>시설유형, 상호명, 성명(대표자), 휴대전화번호, 소재지, 사업자등록증번호, 이미지</strong>
              </p>
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <div className="text-2xl font-bold text-foreground">{franchises?.length || 0}</div>
            <div className="text-sm text-muted-foreground">총 제휴처</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {franchises?.filter(f => f.ntsBusinessStatusCode === "01").length || 0}
            </div>
            <div className="text-sm text-muted-foreground">계속 사업자</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-yellow-600">
              {franchises?.filter(f => f.ntsBusinessStatusCode === "02").length || 0}
            </div>
            <div className="text-sm text-muted-foreground">휴업 사업자</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-red-600">
              {franchises?.filter(f => f.ntsBusinessStatusCode === "03").length || 0}
            </div>
            <div className="text-sm text-muted-foreground">폐업 사업자</div>
          </Card>
        </div>

        {/* Franchise Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">ID</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">상호명</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">사업자등록번호</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">사업자상태</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">과세유형</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">확인일시</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">작업</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                      로딩 중...
                    </td>
                  </tr>
                ) : !franchises || franchises.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                      등록된 제휴처가 없습니다.
                    </td>
                  </tr>
                ) : (
                  franchises.map((franchise) => (
                    <tr key={franchise.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 text-sm">{franchise.id}</td>
                      <td className="px-4 py-3 text-sm font-medium">
                        <Link href={`/franchise/${franchise.id}`} className="text-primary hover:underline">
                          {franchise.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-sm font-mono">
                        {franchise.businessRegistrationNumber}
                      </td>
                      <td className="px-4 py-3">
                        {getStatusBadge(franchise.ntsBusinessStatusCode)}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {franchise.ntsTaxType || "-"}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {franchise.ntsVerifiedAt 
                          ? new Date(franchise.ntsVerifiedAt).toLocaleString("ko-KR")
                          : "-"}
                      </td>
                      <td className="px-4 py-3">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleVerifySingle(franchise.id)}
                          disabled={verifyingId === franchise.id}
                          className="gap-1"
                          data-testid={`button-verify-${franchise.id}`}
                        >
                          <RefreshCw className={`w-3 h-3 ${verifyingId === franchise.id ? "animate-spin" : ""}`} />
                          {verifyingId === franchise.id ? "확인 중" : "확인"}
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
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
