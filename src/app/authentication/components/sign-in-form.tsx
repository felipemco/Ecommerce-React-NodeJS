"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

type FormValues = z.infer<typeof formSchema>;

const formSchema = z.object({
  email: z.email({
    message: "Email Inválido!",
  }),
  password: z.string().min(8, "A senha deve conter no minimo 8 caracteres!"),
});

const SignInForm = () => {
  const router = useRouter();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: FormValues) {
    await authClient.signIn.email({
      email: values.email,
      password: values.password,
      fetchOptions: {
        onSuccess: async () => {
          toast.success("Autenticado com sucesso.");
          console.log("Authenticated with success!");
          console.log(values);
          await authClient.getSession();
          router.push("/");
        },

        onError: (error) => {
          if (error.error.code == "INVALID_EMAIL_OR_PASSWORD") {
            toast.error("E-mail ou senha invalidos.");
            console.log("Invalid authentication.");
            console.log(values);
          } else {
            toast.error(error.error.message);
            console.log(error.error.message);
            console.log(values);
          }
        },
      },
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Acessar Conta</CardTitle>
        <CardDescription>
          Utilize seu email e senha para acesse sua conta.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <CardContent className="grid gap-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>E-mail</FormLabel>
                  <FormControl>
                    <Input placeholder="Digite seu email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Senha</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Digite sua senha"
                      type="password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit">Acessar</Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
};

export default SignInForm;
