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

  // Método antigo - manter por compatibilidade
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

  // NOVO: Método seguro que filtra dados por usuário
  async getDashboardData(userId: number) {
    const hoje = new Date();
    const mesAtual = hoje.getMonth() + 1;
    const anoAtual = hoje.getFullYear();

    // Buscar transações do usuário e seus grupos
    const transacoes = await this.prisma.transacao.findMany({
      where: {
        AND: [
          {
            data: {
              gte: new Date(anoAtual, mesAtual - 1, 1),
              lt: new Date(anoAtual, mesAtual, 1),
            },
          },
          {
            OR: [
              { usuarioId: userId }, // Transações pessoais
              {
                grupo: {
                  membros: {
                    some: { usuarioId: userId } // Transações dos grupos que participa
                  }
                }
              }
            ]
          }
        ]
      },
      include: {
        categoria: true,
        grupo: true,
      },
    });

    // Buscar orçamentos do usuário e seus grupos
    const orcamentos = await this.prisma.orcamento.findMany({
      where: {
        AND: [
          { mes: mesAtual, ano: anoAtual },
          {
            OR: [
              { usuarioId: userId }, // Orçamentos pessoais
              {
                grupo: {
                  membros: {
                    some: { usuarioId: userId } // Orçamentos dos grupos que participa
                  }
                }
              }
            ]
          }
        ]
      },
      include: {
        categoria: true,
        grupo: true,
      },
    });

    // Buscar metas do usuário e seus grupos
    const metas = await this.prisma.meta.findMany({
      where: {
        OR: [
          { usuarioId: userId }, // Metas pessoais
          {
            grupo: {
              membros: {
                some: { usuarioId: userId } // Metas dos grupos que participa
              }
            }
          }
        ]
      },
      include: {
        grupo: true,
      },
    });

    // Agregar transações por tipo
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
        const categoriaNome = t.categoria.nome;
        if (!gastosPorCategoria[categoriaNome]) {
          gastosPorCategoria[categoriaNome] = 0;
        }
        gastosPorCategoria[categoriaNome] += Number(t.valor);
      }
    });

    // Calcular progresso dos orçamentos
    const orcamentosComProgresso = orcamentos.map((orcamento) => {
      const gastosNaCategoria = transacoes
        .filter((t) => t.tipo === 'DESPESA' && t.categoriaId === orcamento.categoriaId)
        .reduce((sum, t) => sum + Number(t.valor), 0);

      const percentualUtilizado = orcamento.valor > 0 ? (gastosNaCategoria / Number(orcamento.valor)) * 100 : 0;

      return {
        ...orcamento,
        gastosAtuais: gastosNaCategoria,
        percentualUtilizado: Math.min(percentualUtilizado, 100), // Máximo 100%
        status: percentualUtilizado > 100 ? 'excedido' : percentualUtilizado > 80 ? 'alerta' : 'ok',
      };
    });

    // Metas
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
      orcamentos: orcamentosComProgresso,
      metas: {
        total: metasTotal,
        completas: metasCompletas,
        percentualCompleto: metasTotal > 0 ? (metasCompletas / metasTotal) * 100 : 0,
        lista: metas,
      },
      totalTransacoes: transacoes.length,
    };
  }

  async findOne(id: number) {
    // Pode ser usado para dashboard personalizado
    return { message: 'Use GET /dashboard para dados agregados' };
  }

  async update(id: number, updateDashboardDto: UpdateDashboardDto) {
    return { message: 'Dashboard não é editável' };
  }

  async remove(id: number) {
    return { message: 'Dashboard não pode ser removido' };
  }
}
