import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertFranchiseSchema, type InsertFranchise } from "@shared/schema";
import { useCreateFranchise } from "@/hooks/use-franchises";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Building2, MapPin, Briefcase, BadgeCheck, Image as ImageIcon, Globe, User, Phone, Lock } from "lucide-react";

const facilityTypes = [
  { value: "resort", label: "리조트" },
  { value: "hotel", label: "호텔" },
  { value: "pension", label: "펜션" },
  { value: "restaurant", label: "음식점" },
  { value: "bakery", label: "제과점" },
  { value: "korean_cuisine", label: "한정식" },
  { value: "cafe", label: "카페" },
  { value: "dessert", label: "디저트" },
  { value: "dried_goods", label: "건어물" },
  { value: "seafood", label: "수산물" },
  { value: "museum", label: "박물관" },
  { value: "art_gallery", label: "미술관" },
  { value: "exhibition", label: "전시관" },
  { value: "literary_hall", label: "문학관/촌" },
  { value: "botanical_garden", label: "화/수목원" },
  { value: "campsite", label: "캠핑장" },
  { value: "retreat_forest", label: "휴양림" },
  { value: "cave", label: "자연동굴" },
  { value: "waterfall", label: "계곡/폭포" },
  { value: "park_garden", label: "공원/정원" },
  { value: "suspension_bridge", label: "출렁다리" },
  { value: "cable_car", label: "케이블카" },
  { value: "experience_village", label: "체험마을" },
  { value: "health_checkup", label: "건강검진" },
  { value: "car_repair", label: "차량수리" },
  { value: "sports_facility", label: "체육시설" },
  { value: "medical_facility", label: "의료시설" },
  { value: "hospital_clinic", label: "병원/의원" },
  { value: "other", label: "기타" },
];

const regions = [
  "서울", "부산", "대구", "인천", "광주", "대전", "울산", "세종",
  "경기도", "강원도", "충청북도", "충청남도", "전라북도", "전라남도",
  "경상북도", "경상남도", "제주도"
];

export function FranchiseRegistrationDialog() {
  const [open, setOpen] = useState(false);
  const [imageInputType, setImageInputType] = useState<"url" | "file">("url");
  const { toast } = useToast();
  const createFranchise = useCreateFranchise();

  const form = useForm<InsertFranchise>({
    resolver: zodResolver(insertFranchiseSchema),
    defaultValues: {
      facilityType: "other",
      name: "",
      location: "",
      region: "",
      businessRegistrationNumber: "",
      businessStatus: "",
      imageUrl: "",
      ownerName: "",
      phoneNumber: "",
      registrationPassword: "",
    },
  });

  const handlePhoneNumberChange = (value: string, onChange: (value: string) => void) => {
    onChange(value);
    const digitsOnly = value.replace(/[^0-9]/g, "");
    if (digitsOnly.startsWith("010") && digitsOnly.length >= 11) {
      const password = digitsOnly.slice(3, 11);
      form.setValue("registrationPassword", password);
    }
  };

  const onSubmit = (data: InsertFranchise) => {
    createFranchise.mutate(data, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
        toast({
          title: "등록 완료!",
          description: "제휴처가 성공적으로 등록되었습니다.",
        });
      },
      onError: (error) => {
        toast({
          title: "등록 실패",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue("imageUrl", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="lg"
          className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl shadow-lg hover:shadow-primary/25 transition-all duration-300 transform hover:-translate-y-0.5"
          data-testid="button-register-franchise"
        >
          제휴처 등록
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[550px] max-h-[90vh] overflow-y-auto rounded-2xl border-none shadow-2xl bg-card/95 backdrop-blur-sm">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">제휴처 등록</DialogTitle>
          <DialogDescription className="text-center">
            새로운 가맹점 정보를 입력하여 등록해주세요.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            
            <FormField
              control={form.control}
              name="facilityType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-muted-foreground" />
                    시설 유형
                  </FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="rounded-xl bg-background/50" data-testid="select-facility-type">
                        <SelectValue placeholder="시설 유형을 선택하세요" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="max-h-60">
                      {facilityTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <BadgeCheck className="w-4 h-4 text-muted-foreground" />
                    상호명
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="예: 서울 시립 미술관" 
                      className="rounded-xl bg-background/50"
                      data-testid="input-name"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="ownerName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    성명 (대표자)
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="예: 홍길동" 
                      className="rounded-xl bg-background/50"
                      data-testid="input-owner-name"
                      {...field}
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      휴대전화번호
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="010-0000-0000" 
                        className="rounded-xl bg-background/50"
                        data-testid="input-phone-number"
                        value={field.value || ""}
                        onChange={(e) => handlePhoneNumberChange(e.target.value, field.onChange)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="registrationPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-muted-foreground" />
                      등록 비밀번호
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="자동 생성됨" 
                        className="rounded-xl bg-background/50"
                        data-testid="input-registration-password"
                        readOnly
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="region"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-muted-foreground" />
                      지역
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value || ""}>
                      <FormControl>
                        <SelectTrigger className="rounded-xl bg-background/50" data-testid="select-region">
                          <SelectValue placeholder="지역 선택" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {regions.map((region) => (
                          <SelectItem key={region} value={region}>
                            {region}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="businessStatus"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2 text-xs font-medium">
                      <BadgeCheck className="w-3 h-3 text-muted-foreground" />
                      사업자 상태
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="영업중 / 휴업" 
                        className="rounded-xl bg-background/50"
                        data-testid="input-business-status"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    소재지 (상세주소)
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="예: 서울특별시 중구 ..." 
                      className="rounded-xl bg-background/50"
                      data-testid="input-location"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="businessRegistrationNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-muted-foreground" />
                    사업자 등록번호
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="000-00-00000" 
                      className="rounded-xl bg-background/50"
                      data-testid="input-registration-number"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-muted-foreground" />
                    이미지 (선택사항)
                  </FormLabel>
                  <div className="flex gap-2 mb-2">
                    <Button
                      type="button"
                      variant={imageInputType === "url" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setImageInputType("url")}
                      data-testid="button-image-url"
                    >
                      URL 입력
                    </Button>
                    <Button
                      type="button"
                      variant={imageInputType === "file" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setImageInputType("file")}
                      data-testid="button-image-file"
                    >
                      파일 첨부
                    </Button>
                  </div>
                  <FormControl>
                    {imageInputType === "url" ? (
                      <Input 
                        placeholder="https://example.com/image.jpg" 
                        className="rounded-xl bg-background/50"
                        value={field.value || ""}
                        onChange={field.onChange}
                        data-testid="input-image-url"
                      />
                    ) : (
                      <Input
                        type="file"
                        accept="image/*"
                        className="rounded-xl bg-background/50"
                        onChange={handleFileChange}
                        data-testid="input-image-file"
                      />
                    )}
                  </FormControl>
                  {field.value && field.value.startsWith("data:") && (
                    <div className="mt-2 rounded-lg overflow-hidden">
                      <img src={field.value} alt="Preview" className="w-full h-32 object-cover" />
                    </div>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="pt-4">
              <Button 
                type="submit" 
                className="w-full rounded-xl py-6 text-base font-semibold"
                disabled={createFranchise.isPending}
                data-testid="button-submit-franchise"
              >
                {createFranchise.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    등록 중...
                  </>
                ) : (
                  "제휴처 등록하기"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
