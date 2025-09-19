import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function somenteNumeros(value: string) {
  return value.replace(/\D/g, "");
}

function formatCpfCnpj(value: string) {
  const v = somenteNumeros(value);
  if (v.length <= 11) {
    // CPF: 000.000.000-00
    return v
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }
  // CNPJ: 00.000.000/0000-00
  return v
    .replace(/(\d{2})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1/$2")
    .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
}

function formatPhone(value: string) {
  const v = somenteNumeros(value);
  if (v.length <= 10) {
    // (00) 0000-0000
    return v
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2")
      .slice(0, 15);
  }
  // (00) 00000-0000
  return v
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2")
    .slice(0, 16);
}

function formatCep(value: string) {
  const v = somenteNumeros(value).slice(0, 8);
  return v.replace(/(\d{5})(\d)/, "$1-$2");
}

export default function Index() {
  const [cpfcnpj, setCpfcnpj] = useState("");
  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const validar = () => {
    const err: string[] = [];
    const num = somenteNumeros(cpfcnpj);
    if (!(num.length === 11 || num.length === 14)) {
      err.push(
        "CPF ou CNPJ inválido. Deve conter 11 (CPF) ou 14 (CNPJ) dígitos.",
      );
    }
    if (!nome.trim() || nome.trim().length < 3) {
      err.push("Nome inválido.");
    }
    if (!categoria.trim()) {
      err.push("Categoria desejada inválida.");
    }
    const tel = somenteNumeros(telefone);
    if (!(tel.length === 10 || tel.length === 11)) {
      err.push(
        "Telefone inválido. Deve conter DDD + número (10 ou 11 dígitos).",
      );
    }
    const c = somenteNumeros(cep);
    if (c.length !== 8) {
      err.push("CEP inválido. Deve conter 8 dígitos.");
    }
    if (!endereco.trim()) {
      err.push("Endereço inválido.");
    }
    setErrors(err);
    return err.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validar()) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-white">
        <div className="w-full max-w-md p-6">
          <div className="rounded-xl border bg-card p-6 shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Cadastro finalizado</h2>
            <p className="text-base text-muted-foreground mb-6">
              Obrigado pelo seu cadastro na Valida CNH.
            </p>
            <div className="rounded-md bg-primary text-primary-foreground p-4">
              <p className="font-medium">
                Entre em contato com o Despachante para finalizar
              </p>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Observação: Não enviamos nenhuma mensagem automática. Por favor,
              entre em contato com o Despachante para concluir seu processo.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 py-12">
      <div className="w-full max-w-md p-6">
        <div className="mb-6">
          <div>
            <h1 className="text-2xl font-extrabold">Valida CNH</h1>
            <p className="text-sm text-muted-foreground">
              Cadastro de clientes — Despachante
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-lg bg-card p-6 shadow">
          <div className="grid grid-cols-1 gap-4">
            <label className="flex flex-col">
              <span className="text-sm font-medium mb-1">CPF / CNPJ</span>
              <Input
                placeholder="000.000.000-00 ou 00.000.000/0000-00"
                value={cpfcnpj}
                onChange={(e) => setCpfcnpj(formatCpfCnpj(e.target.value))}
              />
            </label>

            <label className="flex flex-col">
              <span className="text-sm font-medium mb-1">Nome completo</span>
              <Input
                placeholder="Nome como no documento"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </label>

            <label className="flex flex-col">
              <span className="text-sm font-medium mb-1">
                Qual categoria desejada
              </span>
              <Input
                placeholder="Ex: Categoria A, B, D..."
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
              />
            </label>

            <label className="flex flex-col">
              <span className="text-sm font-medium mb-1">
                Número de celular
              </span>
              <Input
                placeholder="(00) 00000-0000"
                value={telefone}
                onChange={(e) => setTelefone(formatPhone(e.target.value))}
              />
            </label>

            <label className="flex flex-col">
              <span className="text-sm font-medium mb-1">CEP</span>
              <Input
                placeholder="00000-000"
                value={cep}
                onChange={(e) => setCep(formatCep(e.target.value))}
              />
            </label>

            <label className="flex flex-col">
              <span className="text-sm font-medium mb-1">Endereço</span>
              <Input
                placeholder="Rua, número, complemento, bairro"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
              />
            </label>
          </div>

          {errors.length > 0 && (
            <div className="mt-4 rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
              <ul className="list-disc pl-5">
                {errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6">
            <Button type="submit" className="w-full">
              Cadastrar
            </Button>
          </div>
        </form>

        <div className="mt-6 text-xs text-muted-foreground">
          Este site é um serviço de Despachante de Carteira Nacional de
          Habilitação.
        </div>
      </div>
    </div>
  );
}
