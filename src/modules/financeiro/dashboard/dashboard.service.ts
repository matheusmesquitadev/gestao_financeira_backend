import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDashboardDto } from './dto/create-dashboard.dto';
import { UpdateDashboardDto } from './dto/update-dashboard.dto';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDashboardDto: CreateDashboardDto) {
    // Dashboard é geralmente um recurso que não é criado, mas agregado
    return { message: 'Dashboard é um agregador de dados' };
  }

  async findAll() {
    const hoje = new Date();
    const mesAtual = hoje.getMonth() + 1;
    const anoAtual = hoje.getFullYear();

    // Total de receitas e despesas do mês
    const transacoes = await this.prisma.transacao.findMany({
      where: {
        data: {
          gte: new Date(anoAtual, mesAtual - 1, 1),
          lt: new Date(anoAtual, mesAtual, 1),
        },
      },
      include: {
        categoria: true,
      },
    });

    // Agregar por tipo
    const receitas = transacoes
      .filter((t) => t.tipo === 'RECEITA')
      .reduce((sum, t) => sum + Number(t.valor), 0);

    const despesas = transacoes
      .filter((t) => t.tipo === 'DESPESA')
      .reduce((sum, t) => sum + Number(t.valor), 0);

    const saldo = receitas - despesas;

    // Gastos por categoria
    const gastosPorCategoria = {};
    transacoes.forEach((t) => {
      if (t.tipo === 'DESPESA') {
        if (!gastosPorCategoria[t.categoria.nome]) {
          gastosPorCategoria[t.categoria.nome] = 0;
        }
        gastosPorCategoria[t.categoria.nome] += Number(t.valor);
      }
    });

    // Metas
    const metas = await this.prisma.meta.findMany();
    const metasTotal = metas.length;
    const metasCompletas = metas.filter((m) => m.concluida).length;

    return {
      periodo: {
        mes: mesAtual,
        ano: anoAtual,
      },
      resumo: {
        receitas,
        despesas,
        saldo,
      },
      gastosPorCategoria,
      metas: {
        total: metasTotal,
        completas: metasCompletas,
        percentualCompleto: metasTotal > 0 ? (metasCompletas / metasTotal) * 100 : 0,
      },
      totalTransacoes: transacoes.length,
    };
  }

  async findOne(id: number) {
    // Pode ser usado para dashboard personalizado
    return this.findAll();
  }

  async update(id: number, updateDashboardDto: UpdateDashboardDto) {
    return { message: 'Dashboard não é editável' };
  }

  async remove(id: number) {
    return { message: 'Dashboard não pode ser removido' };
  }
}
