import { Header } from "@/components/layout/Header";

export default function TenantsPage() {
  return (
    <div className="space-y-6">
      <Header
        title="Inquilinos"
        description="Gerencie as clínicas e empresas cadastradas."
      />
      <div className="p-4 border border-dashed rounded-lg">
        <p className="text-muted-foreground">Tabela de inquilinos será implementada aqui.</p>
      </div>
    </div>
  );
}
