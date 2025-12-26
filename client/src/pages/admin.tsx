import { useState, useRef, useMemo } from "react";
import { Link } from "wouter";
import { 
  Sparkles, RefreshCw, CheckCircle, XCircle, Clock, AlertCircle, Shield, 
  Upload, FileSpreadsheet, Eye, Building2, TrendingUp, Users, BarChart3,
  Store, MapPin, Calendar
} from "lucide-react";
import { useFranchises } from "@/hooks/use-franchises";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { FranchiseRegistrationDialog } from "@/components/franchise-registration-dialog";

const facilityTypeLabels: Record<string, string> = {
  resort: "리조트", hotel: "호텔", pension: "펜션", restaurant: "음식점",
  bakery: "제과점", korean_cuisine: "한정식", cafe: "카페", dessert: "디저트",
  dried_goods: "건어물", seafood: "수산물", museum: "박물관", art_gallery: "미술관",
  exhibition: "전시관", literary_hall: "문학관/촌", botanical_garden: "화/수목원",
  campsite: "캠핑장", retreat_forest: "휴양림", cave: "자연동굴", waterfall: "계곡/폭포",
  park_garden: "공원/정원", suspension_bridge: "출렁다리", cable_car: "케이블카",
  experience_village: "체험마을", health_checkup: "건강검진", car_repair: "차량수리",
  sports_facility: "체육시설", medical_facility: "의료시설", hospital_clinic: "병원/의원",
  other: "기타",
};

export default function Admin() {
  const { data: franchises, isLoading } = useFranchises();
  const { toast } = useToast();
  const [verifyingId, setVerifyingId] = useState<number | null>(null);
  const [verifyingAll, setVerifyingAll] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const stats = useMemo(() => {
    if (!franchises) return null;
    
    const totalViews = franchises.reduce((sum, f) => sum + (f.viewCount || 0), 0);
    const activeCount = franchises.filter(f => f.ntsBusinessStatusCode === "01").length;
    const suspendedCount = franchises.filter(f => f.ntsBusinessStatusCode === "02").length;
    const closedCount = franchises.filter(f => f.ntsBusinessStatusCode === "03").length;
    const unverifiedCount = franchises.filter(f => !f.ntsBusinessStatusCode).length;
    
    const byFacilityType = franchises.reduce((acc, f) => {
      acc[f.facilityType] = (acc[f.facilityType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const byRegion = franchises.reduce((acc, f) => {
      const region = f.region || "미지정";
      acc[region] = (acc[region] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const topViewed = [...franchises].sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0)).slice(0, 5);
    const recentlyAdded = [...franchises].sort((a, b) => b.id - a.id).slice(0, 5);
    
    return {
      total: franchises.length,
      totalViews,
      activeCount,
      suspendedCount,
      closedCount,
      unverifiedCount,
      byFacilityType,
      byRegion,
      topViewed,
      recentlyAdded,
    };
  }, [franchises]);

  const handleVerifySingle = async (id: number) => {
    setVerifyingId(id);
    try {
      const res = await fetch(`/api/franchises/${id}/verify`, { method: "POST" });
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
      const res = await fetch("/api/admin/verify-all", { method: "POST" });
      if (!res.ok) throw new Error("일괄 확인 실패");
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
          if (!res.ok) throw new Error("업로드 실패");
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
          if (fileInputRef.current) fileInputRef.current.value = "";
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setUploading(false);
      toast({ title: "파일 읽기 실패", description: "파일을 읽을 수 없습니다", variant: "destructive" });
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
      <header className="bg-white border-b sticky top-0 z-50 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              강원생활도민증 <span className="text-primary">제휴처</span>
            </h1>
          </Link>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground items-center">
            <Link href="/service-intro" className="hover:text-foreground transition-colors">서비스 소개</Link>
            <FranchiseRegistrationDialog />
            <Link href="/find-franchise" className="hover:text-foreground transition-colors">가맹점 찾기</Link>
            <Link href="/customer-service" className="hover:text-foreground transition-colors">고객센터</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-8 h-8 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">관리자 대시보드</h2>
            </div>
            <p className="text-muted-foreground">제휴처 현황을 한눈에 확인하고 관리하세요.</p>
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
            <Button onClick={() => fileInputRef.current?.click()} disabled={uploading} variant="outline" className="gap-2" data-testid="button-upload-excel">
              {uploading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileSpreadsheet className="w-4 h-4" />}
              {uploading ? "업로드 중..." : "엑셀 업로드"}
            </Button>
            <Button onClick={handleVerifyAll} disabled={verifyingAll || isLoading} className="gap-2" data-testid="button-verify-all">
              <RefreshCw className={`w-4 h-4 ${verifyingAll ? "animate-spin" : ""}`} />
              {verifyingAll ? "확인 중..." : "전체 일괄 확인"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Store className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">총 제휴처</span>
            </div>
            <div className="text-2xl font-bold">{stats?.total || 0}</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Eye className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">총 조회수</span>
            </div>
            <div className="text-2xl font-bold">{stats?.totalViews?.toLocaleString() || 0}</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-xs text-muted-foreground">계속 사업자</span>
            </div>
            <div className="text-2xl font-bold text-green-600">{stats?.activeCount || 0}</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-yellow-500" />
              <span className="text-xs text-muted-foreground">휴업</span>
            </div>
            <div className="text-2xl font-bold text-yellow-600">{stats?.suspendedCount || 0}</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <XCircle className="w-4 h-4 text-red-500" />
              <span className="text-xs text-muted-foreground">폐업</span>
            </div>
            <div className="text-2xl font-bold text-red-600">{stats?.closedCount || 0}</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-gray-400" />
              <span className="text-xs text-muted-foreground">미확인</span>
            </div>
            <div className="text-2xl font-bold text-gray-500">{stats?.unverifiedCount || 0}</div>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              현황 분석
            </TabsTrigger>
            <TabsTrigger value="list" className="gap-2">
              <Building2 className="w-4 h-4" />
              제휴처 목록
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    시설유형별 현황
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {stats?.byFacilityType && Object.entries(stats.byFacilityType)
                      .sort(([,a], [,b]) => b - a)
                      .map(([type, count]) => (
                        <div key={type} className="flex items-center justify-between">
                          <span className="text-sm">{facilityTypeLabels[type] || type}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-primary rounded-full" 
                                style={{ width: `${(count / (stats?.total || 1)) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-8 text-right">{count}</span>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    지역별 현황
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {stats?.byRegion && Object.entries(stats.byRegion)
                      .sort(([,a], [,b]) => b - a)
                      .map(([region, count]) => (
                        <div key={region} className="flex items-center justify-between">
                          <span className="text-sm">{region}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-blue-500 rounded-full" 
                                style={{ width: `${(count / (stats?.total || 1)) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-8 text-right">{count}</span>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    인기 제휴처 TOP 5
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stats?.topViewed.map((f, idx) => (
                      <div key={f.id} className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <Link href={`/franchise/${f.id}`} className="text-sm font-medium hover:text-primary truncate block">
                            {f.name}
                          </Link>
                          <span className="text-xs text-muted-foreground">{facilityTypeLabels[f.facilityType] || f.facilityType}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Eye className="w-3 h-3" />
                          {f.viewCount || 0}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    최근 등록 제휴처
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stats?.recentlyAdded.map((f) => (
                      <div key={f.id} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                          <Store className="w-3 h-3 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link href={`/franchise/${f.id}`} className="text-sm font-medium hover:text-primary truncate block">
                            {f.name}
                          </Link>
                          <span className="text-xs text-muted-foreground">{facilityTypeLabels[f.facilityType] || f.facilityType}</span>
                        </div>
                        {getStatusBadge(f.ntsBusinessStatusCode)}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="p-4 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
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
          </TabsContent>

          <TabsContent value="list">
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">ID</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">상호명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">시설유형</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">사업자등록번호</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">사업자상태</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">조회수</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">확인일시</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">작업</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {isLoading ? (
                      <tr>
                        <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">로딩 중...</td>
                      </tr>
                    ) : !franchises || franchises.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">등록된 제휴처가 없습니다.</td>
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
                          <td className="px-4 py-3 text-sm text-muted-foreground">
                            {facilityTypeLabels[franchise.facilityType] || franchise.facilityType}
                          </td>
                          <td className="px-4 py-3 text-sm font-mono">{franchise.businessRegistrationNumber}</td>
                          <td className="px-4 py-3">{getStatusBadge(franchise.ntsBusinessStatusCode)}</td>
                          <td className="px-4 py-3 text-sm">{franchise.viewCount || 0}</td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">
                            {franchise.ntsVerifiedAt ? new Date(franchise.ntsVerifiedAt).toLocaleString("ko-KR") : "-"}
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
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t bg-card py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground">© 2025 강원생활도민증 제휴처. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">이용약관</a>
            <a href="#" className="hover:text-foreground">개인정보처리방침</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
