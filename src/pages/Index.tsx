"use client";

import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, Plus } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8">
        {/* Cabeçalho */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-gray-900">Gerenciador de Tarefas</h1>
          <p className="text-xl text-gray-600">
            Organize suas tarefas diárias com elegância e eficiência
          </p>
        </div>

        {/* Cards de funcionalidades */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Plus className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="text-lg">Criar Tarefas</CardTitle>
              <CardDescription>
                Adicione novas tarefas rapidamente com nosso intuitivo formulário
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle className="text-lg">Acompanhar Progresso</CardTitle>
              <CardDescription>
                Monitore o status de cada tarefa com visualização clara
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle className="text-lg">Gerenciar Prazos</CardTitle>
              <CardDescription>
                Controle datas de conclusão e mantenha tudo em dia
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Botão principal */}
        <div className="text-center">
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
            <a href="/tasks" className="flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Começar a Gerenciar Tarefas</span>
            </a>
          </Button>
        </div>

        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;