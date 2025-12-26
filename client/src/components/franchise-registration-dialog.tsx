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
import { Loader2, Building2, MapPin, Briefcase, BadgeCheck, Image as ImageIcon } from "lucide-react";

export function FranchiseRegistrationDialog() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const createFranchise = useCreateFranchise();

  const form = useForm<InsertFranchise>({
    resolver: zodResolver(insertFranchiseSchema),
    defaultValues: {
      facilityType: "other",
      name: "",
      location: "",
      businessRegistrationNumber: "",
      businessStatus: "",
      imageUrl: "",
    },
  });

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

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="lg"
          className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl shadow-lg hover:shadow-primary/25 transition-all duration-300 transform hover:-translate-y-0.5"
        >
          제휴처 등록
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] rounded-2xl border-none shadow-2xl bg-card/95 backdrop-blur-sm">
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
                      <SelectTrigger className="rounded-xl bg-background/50">
                        <SelectValue placeholder="시설 유형을 선택하세요" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="museum">박물관 (Museum)</SelectItem>
                      <SelectItem value="art_gallery">미술관 (Art Gallery)</SelectItem>
                      <SelectItem value="restaurant">음식점 (Restaurant)</SelectItem>
                      <SelectItem value="cafe">카페 (Cafe)</SelectItem>
                      <SelectItem value="other">기타 (Other)</SelectItem>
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
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="businessRegistrationNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2 text-xs font-medium">
                      <Briefcase className="w-3 h-3 text-muted-foreground" />
                      사업자 등록번호
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="000-00-00000" 
                        className="rounded-xl bg-background/50"
                        {...field} 
                      />
                    </FormControl>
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
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-muted-foreground" />
                    이미지 URL (선택사항)
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="https://example.com/image.jpg" 
                      className="rounded-xl bg-background/50"
                      value={field.value || ""}
                      onChange={field.onChange}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full rounded-xl mt-2 h-12 text-base font-semibold"
              disabled={createFranchise.isPending}
            >
              {createFranchise.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  등록 중...
                </>
              ) : (
                "등록 완료"
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
