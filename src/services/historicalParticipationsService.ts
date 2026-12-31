/**
 * SERVIÇO DE PARTICIPAÇÕES HISTÓRICAS POR GRUPO
 * 
 * Computa de forma unificada e autoritativa o ranking de presenças,
 * títulos e vices para cada divisão do Carnaval Carioca:
 * - Grupo Especial
 * - Série Ouro
 * - Série Prata
 * - Série Bronze
 * - Grupo de Avaliação
 */

import type { School, YearHistory, DivisionId } from '../types/carnaval';
import { cleanSchoolName } from '../utils/schoolNameUtils';
import { HISTORICAL_CARNAVAL_RECORDS, INITIAL_SCHOOLS } from '../data/carnavalData';
import { OFFICIAL_LIESA_HISTORICAL_STANDINGS } from './liesaRankingService';
import { OFFICIAL_OURO_HISTORICAL_STANDINGS } from '../data/ouroHistoricalData';
import { OFFICIAL_PRATA_HISTORICAL_STANDINGS } from '../data/prataHistoricalData';
import { OFFICIAL_BRONZE_HISTORICAL_STANDINGS } from '../data/bronzeHistoricalData';
import { OFFICIAL_AVALIACAO_HISTORICAL_STANDINGS } from '../data/avaliacaoHistoricalData';
import { OFFICIAL_AVALIACAO_YEARLY_RESULTS, OFFICIAL_AVALIACAO_RECORDS_BY_SCHOOL } from '../data/avaliacaoChampionsData';
import { OFFICIAL_GRUPO_E_HISTORICAL_STANDINGS } from '../data/grupoEHistoricalData';
import { OFFICIAL_GRUPO_E_YEARLY_RESULTS, OFFICIAL_GRUPO_E_RECORDS_BY_SCHOOL } from '../data/grupoEChampionsData';

export type ParticipationsDivisionId = DivisionId | 'grupo_e';

export interface GroupParticipationRecord {
  position: number;
  schoolId: string;
  schoolName: string;
  school?: School;
  totalParticipations: number;
  years: number[];
  firstYear: number;
  lastYear: number;
  titlesCount: number;
  vicesCount: number;
  currentDivision?: DivisionId;
  isCurrentlyInGroup?: boolean;
}

/**
 * Normaliza e resolve o ID canônico de uma escola a partir de ID ou nome
 */
export function resolveSchoolId(rawId: string, rawName?: string, schoolsMap?: Map<string, School>): string {
  const clean = (rawId || '').toLowerCase().trim();
  if (clean === 'renascer_de_jacarepagua' || clean === 'renascer_jacarepagua') return 'renascer_jacarepagua';
  if (clean && schoolsMap?.has(clean)) return clean;

  const name = (rawName || '').toLowerCase().trim();
  if (name.includes('maricá') || name.includes('marica')) return 'marica';
  if (name.includes('imperio serrano') || name.includes('império serrano')) return 'imperio_serrano';
  if (name.includes('padre miguel') && name.includes('unidos')) return 'unidos_padre_miguel';
  if (name.includes('boi da ilha') || clean.includes('boi_da_ilha')) return 'boi_da_ilha';
  if (name.includes('ilha do governador') || (name.includes('união') && name.includes('ilha'))) return 'uniao_da_ilha';
  if (name.includes('cima da hora')) return 'em_cima_da_hora';
  if (name.includes('estácio') || name.includes('estacio')) return 'estacio_de_sa';
  if (name.includes('porto da pedra')) return 'porto_da_pedra';
  if (name.includes('parque acari')) return 'parque_acari';
  if (name.includes('foliões') || name.includes('folioes') || clean.includes('folioes')) return 'folioes_de_botafogo';
  if (name.includes('botafogo')) return 'botafogo_samba_clube';
  if (name.includes('zumbi') || clean.includes('zumbi')) return 'independentes_do_zumbi';
  if (name.includes('vila são luís') || name.includes('vila sao luis') || clean.includes('vila_sao_luis')) return 'unidos_da_vila_sao_luis';
  if (name.includes('vigário') || name.includes('vigario')) return 'vigario_geral';
  if (name.includes('ponte')) return 'unidos_da_ponte';
  if (name.includes('jardim bangu') || clean.includes('jardim_bangu')) return 'academicos_do_jardim_bangu';
  if (name.includes('unidos do jardim') || clean === 'unidos_do_jardim') return 'unidos_do_jardim';
  if (name.includes('passa régua') || name.includes('passa regua') || clean === 'passa_regua') return 'passa_regua';
  if (name.includes('bangu')) return 'unidos_de_bangu';
  if (name.includes('arranco')) return 'arranco';
  if (name.includes('inocentes')) return 'inocentes';
  if (name.includes('união do jacarezinho') || name.includes('uniao do jacarezinho') || clean === 'uniao_do_jacarezinho') return 'uniao_do_jacarezinho';
  if (name.includes('jacarezinho')) return 'jacarezinho';
  if (name.includes('portela')) return 'portela';
  if (name.includes('mangueira')) return 'mangueira';
  if (name.includes('viradouro')) return 'viradouro';
  if (name.includes('beija-flor') || name.includes('beija flor')) return 'beija_flor';
  if (name.includes('salgueiro de são gonçalo') || name.includes('salgueiro de sao goncalo') || clean === 'salgueiro_de_sao_goncalo') return 'salgueiro_de_sao_goncalo';
  if (name.includes('unidos do salgueiro') || clean === 'unidos_do_salgueiro') return 'unidos_do_salgueiro';
  if (name.includes('salgueiro')) return 'salgueiro';
  if (name.includes('vila isabel')) return 'vila_isabel';
  if (name.includes('imperatriz')) return 'imperatriz';
  if (name.includes('acadêmicos da barra da tijuca') || name.includes('academicos da barra da tijuca') || clean === 'academicos_da_barra_da_tijuca') return 'academicos_da_barra_da_tijuca';
  if (name.includes('unidos da barra da tijuca') || clean === 'unidos_da_barra_da_tijuca') return 'unidos_da_barra_da_tijuca';
  if (name.includes('tijuca') && !name.includes('império') && !name.includes('imperio') && !name.includes('barra')) return 'tijuca';
  if (
    clean === 'grande_rio_duque_de_caxias' ||
    clean.includes('grande_rio_duque_de_caxias') ||
    clean === 'grande_rio_antiga' ||
    clean.includes('grande_rio_antiga') ||
    name.includes('grande rio (antiga)') ||
    name.includes('gres grande rio') ||
    name.includes('grande rio antiga') ||
    name.includes('duque de caxias') ||
    (name.includes('grande rio') && !name.includes('acadêmicos') && !name.includes('academicos') && clean !== 'grande_rio')
  ) {
    return 'grande_rio_duque_de_caxias';
  }
  if (name.includes('grande rio')) return 'grande_rio';
  if (name.includes('unidos do tuiuti') || clean.includes('unidos_do_tuiuti')) return 'unidos_do_tuiuti';
  if (name.includes('escola tuiuti') || name.includes('escola de samba tuiuti') || clean === 'escola_tuiuti') return 'escola_tuiuti';
  if (name.includes('tuiuti')) return 'tuiuti';
  if (name.includes('manguariba') || clean.includes('manguariba')) return 'manguariba';
  if (name.includes('vasconcelos') || clean.includes('vasconcelos')) return 'mocidade_de_vasconcelos';
  if (name.includes('inhaúma') || name.includes('inhauma') || clean.includes('inhauma')) return 'mocidade_de_inhauma';
  if (name.includes('santa marta') || clean.includes('santa_marta')) return 'santa_marta';
  if (name.includes('cidade de deus') || clean.includes('cidade_de_deus')) return 'mocidade_cidade_de_deus';
  if (name.includes('vicente de carvalho') || clean.includes('vicente_de_carvalho')) return 'vicente_de_carvalho';
  if (name.includes('mocidade unida da mineira') || clean.includes('mocidade_unida_da_mineira')) return 'grbc_mocidade_unida_da_mineira';
  if (name.includes('mocidade louca') || clean.includes('mocidade_louca')) return 'mocidade_louca_sao_cristovao';
  if (name.includes('mocidade de um paraíso') || name.includes('mocidade de um paraiso') || clean.includes('mocidade_de_um_paraiso')) return 'mocidade_de_um_paraiso';
  if (name.includes('mocidade de cachambi') || clean.includes('mocidade_de_cachambi')) return 'mocidade_de_cachambi';
  if (name.includes('mocidade unidos do riachuelo') || name.includes('modelo unidos do riachuelo') || clean.includes('mocidade_unidos_do_riachuelo')) return 'mocidade_unidos_do_riachuelo';
  if (name.includes('união da mocidade') || name.includes('uniao da mocidade') || clean.includes('uniao_da_mocidade')) return 'uniao_da_mocidade';
  if (name.includes('unidos da mocidade') || clean.includes('unidos_da_mocidade')) return 'unidos_da_mocidade';
  if (name.includes('recreio da mocidade') || clean.includes('recreio_da_mocidade')) return 'recreio_da_mocidade';
  if (name.includes('prazer da mocidade') || clean.includes('prazer_da_mocidade')) return 'prazer_da_mocidade';
  if (name.includes('paraíso da mocidade') || name.includes('paraiso da mocidade') || clean.includes('paraiso_da_mocidade')) return 'paraiso_da_mocidade';
  if (name.includes('praça seca') || name.includes('praca seca') || clean.includes('praca_seca')) return 'imperio_da_praca_seca';
  if (
    clean === 'mocidade' ||
    clean === 'mocidade_independente' ||
    clean === 'mocidade_independente_de_padre_miguel' ||
    name === 'mocidade' ||
    name === 'mocidade independente' ||
    name === 'g.r.e.s. mocidade independente' ||
    name === 'gres mocidade independente' ||
    (name.includes('mocidade') &&
      (name.includes('padre miguel') ||
        (name.includes('independente') && !name.includes('inhaúma') && !name.includes('inhauma'))))
  ) {
    return 'mocidade';
  }
  if (name.includes('academia niterói') || name.includes('academia niteroi') || clean === 'academia_niteroi_de_samba') return 'academia_niteroi_de_samba';
  if (name.includes('niterói') || name.includes('niteroi')) return 'niteroi';
  if (name.includes('santa cruz')) return 'santa_cruz';
  if (name.includes('são clemente') || name.includes('sao clemente')) return 'sao_clemente';
  if (name.includes('tradição') || name.includes('tradicao')) return 'tradicao';
  if (name.includes('cubango')) return 'cubango';
  if (name.includes('rocinha')) return 'rocinha';
  if (name.includes('flor do lins') || clean === 'flor_do_lins') return 'flor_do_lins';
  if (name.includes('lins')) return 'lins_imperial';
  if (name.includes('cartolinhas') || clean === 'cartolinhas_de_caxias') return 'cartolinhas_de_caxias';
  if (name.includes('vaz lobo') || clean === 'uniao_vaz_lobo') return 'uniao_vaz_lobo';
  if (name.includes('unidos da piedade') || clean === 'unidos_da_piedade') return 'unidos_da_piedade';
  if (name.includes('piedade') || clean === 'uniao_da_piedade') return 'uniao_da_piedade';
  if (name.includes('alunos da penha') || clean === 'alunos_da_penha_circular') return 'alunos_da_penha_circular';
  if (name.includes('penha circular') || clean === 'aprendizes_da_penha_circular') return 'aprendizes_da_penha_circular';
  if (name.includes('império de bonsucesso') || name.includes('imperio de bonsucesso') || clean === 'imperio_de_bonsucesso') return 'imperio_de_bonsucesso';
  if (name.includes('independentes de mesquita') || clean === 'independentes_de_mesquita') return 'independentes_de_mesquita';
  if (name.includes('universitária') || name.includes('universitaria') || clean === 'universitaria_de_rocha_miranda') return 'universitaria_de_rocha_miranda';
  if (name.includes('além do horizonte') || name.includes('alem do horizonte') || clean === 'alem_do_horizonte') return 'alem_do_horizonte';
  if (name.includes('unidos da favela') || clean === 'unidos_da_favela') return 'unidos_da_favela';
  if (((name.includes('jacaré') || name.includes('jacare')) && !name.includes('jacarezinho') && !name.includes('jacarepagua') && !name.includes('jacarepaguá')) || clean === 'unidos_do_jacare') return 'unidos_do_jacare';
  if (name.includes('morro azul') || clean === 'unidos_do_morro_azul') return 'unidos_do_morro_azul';
  if (name.includes('unidos do salgueiro') || clean === 'unidos_do_salgueiro') return 'unidos_do_salgueiro';
  if (name.includes('boca do mato') || clean === 'aprendizes_boca_do_mato') return 'aprendizes_boca_do_mato';
  if (name.includes('filhos do deserto') || clean === 'filhos_do_deserto') return 'filhos_do_deserto';
  if (name.includes('marangá') || name.includes('maranga') || clean === 'imperio_do_maranga') return 'imperio_do_maranga';
  if (name.includes('unidos de nilópolis') || name.includes('unidos de nilopolis') || clean === 'unidos_de_nilopolis') return 'unidos_de_nilopolis';
  if (name.includes('sossego')) return 'academicos_do_sossego';
  if (name.includes('renascer de nova iguaçu') || name.includes('renascer de nova iguacu')) return 'renascer_de_nova_iguacu';
  if (name.includes('renascer de vaz lobo')) return 'gres_renascer_de_vaz_lobo';
  if (name.includes('renascer')) return 'renascer_jacarepagua';
  if (name.includes('alegria da zona sul') || clean.includes('alegria_da_zona_sul')) return 'alegria_da_zona_sul';
  if (name.includes('curicica') || clean.includes('curicica')) return 'curicica';
  if (name.includes('caprichosos')) return 'caprichosos_de_pilares';
  if (name.includes('lucas')) return 'unidos_de_lucas';
  if (name.includes('sereno') || clean.includes('sereno')) return 'sereno_campo_grande';
  if (name.includes('paraíso de santa teresa') || name.includes('paraiso de santa teresa') || clean === 'paraiso_de_santa_teresa') return 'paraiso_de_santa_teresa';
  if (name.includes('santa tereza') || name.includes('santa teresa') || clean.includes('santa_tereza')) return 'vila_santa_tereza';
  if (name.includes('vizinha') || clean.includes('vizinha')) return 'vizinha_faladeira';
  if (name.includes('união de jacarepaguá') || name.includes('uniao de jacarepagua') || clean.includes('uniao_de_jacarepagua') || clean.includes('uniao_jacarepagua')) return 'uniao_de_jacarepagua';
  if (name.includes('leão de nova iguaçu') || name.includes('leao de nova iguacu') || clean.includes('leao_de_nova_iguacu') || clean.includes('leao_nova_iguacu')) return 'leao_de_nova_iguacu';
  if (name.includes('império da tijuca') || name.includes('imperio da tijuca') || clean.includes('imperio_da_tijuca')) return 'imperio_da_tijuca';
  if (name.includes('villa rica') || name.includes('vila rica') || clean.includes('villa_rica') || clean.includes('vila_rica')) return 'villa_rica';
  if (name.includes('cabuçu') || name.includes('cabucu') || clean.includes('cabucu')) return 'cabucu';
  if (name.includes('dendê') || name.includes('dende') || clean.includes('dende')) return 'academicos_do_dende';
  if (name.includes('arrastão') || name.includes('arrastao') || clean.includes('arrastao')) return 'arrastao_cascadura';
  if (name.includes('engenho da rainha') || clean.includes('engenho_da_rainha')) return 'engenho_da_rainha';
  if (name.includes('difícil') || name.includes('dificil') || clean.includes('dificil')) return 'dificil_e_o_nome';
  if (name.includes('orgulho de cordovil') || clean.includes('orgulho_de_cordovil')) return 'orgulho_de_cordovil';
  if (name.includes('unidos de cordovil') || clean.includes('unidos_de_cordovil')) return 'unidos_de_cordovil';
  if (name.includes('cordovil') || clean.includes('cordovil')) return 'independentes_cordovil';
  if (name.includes('canários') || name.includes('canarios') || clean.includes('canarios')) return 'canarios_laranjeiras';
  if (name.includes('campinho') || clean.includes('campinho')) return 'unidos_do_campinho';
  if (name.includes('tupy') || name.includes('bras de pina') || name.includes('brás de pina')) return 'tupy_bras_de_pina';
  if (name.includes('unidos do barão') || name.includes('unidos do barao') || clean.includes('unidos_do_barao')) return 'unidos_do_barao';
  if (name.includes('império de jacarepaguá') || name.includes('imperio de jacarepagua') || name.includes('império da jacarepaguá') || name.includes('imperio da jacarepagua') || clean.includes('imperio_de_jacarepagua')) return 'imperio_de_jacarepagua';
  if (name.includes('recreio de rocha miranda') || clean.includes('recreio_de_rocha_miranda')) return 'recreio_de_rocha_miranda';
  if (name.includes('independentes da serra') || name.includes('independente da serra') || clean.includes('independentes_da_serra')) return 'independentes_da_serra';
  if (name.includes('leme') || clean.includes('leme')) return 'unidos_do_leme';
  if (name.includes('verde e amarelo') || clean.includes('verde_e_amarelo')) return 'verde_e_amarelo';
  if (name.includes('recreio da mocidade') || clean.includes('recreio_da_mocidade')) return 'recreio_da_mocidade';
  if (name.includes('unidos da mocidade') || clean.includes('unidos_da_mocidade')) return 'unidos_da_mocidade';
  if (name.includes('imperio do grotao') || name.includes('império do grotão') || clean.includes('imperio_do_grotao')) return 'imperio_do_grotao';
  if (name.includes('paraiso do grotao') || name.includes('paraíso do grotão') || clean.includes('paraiso_do_grotao')) return 'paraiso_do_grotao';
  if (name.includes('grotão') || name.includes('grotao') || clean.includes('grotao')) return 'paraiso_do_grotao';
  if (name.includes('união do cruzeiro') || name.includes('uniao do cruzeiro') || clean.includes('uniao_do_cruzeiro')) return 'uniao_do_cruzeiro';
  if (name.includes('santo antônio') || name.includes('santo antonio') || clean.includes('santo_antonio')) return 'unidos_de_santo_antonio';
  if (name.includes('arapá') || name.includes('arapa') || clean.includes('arapa')) return 'unidos_do_arapa';
  if (name.includes('flamanguaça') || name.includes('flamanguaca') || name.includes('fla manguaça') || name.includes('fla manguaca') || clean === 'flamanguaca' || clean === 'fla_manguaca') return 'fla_manguaca';
  if (name.includes('império da uva') || name.includes('imperio da uva') || clean === 'imperio_da_uva') return 'imperio_da_uva';
  if (name.includes('abolição') || name.includes('abolicao') || clean === 'abolicao') return 'abolicao';
  if (name.includes('feitiço carioca') || name.includes('feitico carioca') || clean === 'feitico_carioca') return 'feitico_carioca';
  if (name.includes('tubarão') || name.includes('tubarao') || clean === 'tubarao_mesquita') return 'tubarao_mesquita';
  if (name.includes('alegria do vilar') || clean === 'alegria_do_vilar') return 'alegria_do_vilar';
  if (name.includes('santa marta') || clean === 'santa_marta') return 'santa_marta';
  if (name.includes('olaria') || clean === 'independentes_olaria') return 'independentes_olaria';
  if (name.includes('império de nova iguaçu') || name.includes('imperio de nova iguacu') || clean === 'imperio_nova_iguacu') return 'imperio_nova_iguacu';
  if (name.includes('siri de ramos') || name.includes('boca de siri') || clean === 'siri_de_ramos' || clean === 'boca_de_siri') return 'siri_de_ramos';
  if (name.includes('praça da bandeira') || name.includes('praca da bandeira') || name.includes('independente de são joão de meriti') || name.includes('independente de sao joao de meriti') || clean === 'praca_da_bandeira' || clean === 'independente_de_sao_joao_de_meriti') return 'praca_da_bandeira';
  if (name.includes('chatuba') || clean === 'chatuba') return 'chatuba';
  if (name.includes('concentra imperial') || clean === 'concentra_imperial') return 'concentra_imperial';
  if (name.includes('unidos da barra da tijuca') || clean === 'unidos_da_barra_da_tijuca') return 'unidos_da_barra_da_tijuca';
  if (name.includes('flor da mina') || clean === 'flor_da_mina') return 'flor_da_mina';
  if (name.includes('alegria de copacabana') || clean === 'alegria_de_copacabana') return 'alegria_de_copacabana';
  if (name.includes('acadêmicos de jacarepaguá') || name.includes('academicos de jacarepagua') || clean === 'academicos_de_jacarepagua') return 'academicos_de_jacarepagua';
  if (name.includes('arame de ricardo') || clean === 'arame_de_ricardo') return 'arame_de_ricardo';
  if (name.includes('força jovem') || name.includes('forca jovem') || name.includes('cruzmaltina') || clean === 'forca_jovem' || clean === 'uniao_cruzmaltina') return 'uniao_cruzmaltina';
  if (name.includes('acadêmicos do peixe') || name.includes('academicos do peixe') || clean === 'academicos_do_peixe') return 'academicos_do_peixe';
  if (name.includes('rosa de ouro') || clean === 'rosa_de_ouro') return 'rosa_de_ouro';
  if (name.includes('raça rubro') || name.includes('raca rubro') || clean === 'raca_rubro_negra') return 'raca_rubro_negra';
  if (name.includes('diversidade') || clean === 'academicos_da_diversidade') return 'academicos_da_diversidade';
  if (name.includes('unidos de são cristóvão') || name.includes('unidos de sao cristovao') || clean === 'sao_cristovao') return 'sao_cristovao';
  if (name.includes('novo império') || name.includes('novo imperio') || clean === 'novo_imperio') return 'novo_imperio';
  if (name.includes('pedra branca') || clean === 'academicos_da_pedra_branca') return 'academicos_da_pedra_branca';
  if (name.includes('mensageiros da paz') || clean === 'mensageiros_da_paz') return 'mensageiros_da_paz';
  if (name.includes('garras do tigre') || clean === 'garras_do_tigre') return 'garras_do_tigre';
  if (name.includes('vila kennedy') || clean === 'unidos_da_vila_kennedy' || clean === 'vila_kennedy') return 'unidos_da_vila_kennedy';
  if (name.includes('imperadores rubro') || clean === 'imperadores_rubro_negros') return 'imperadores_rubro_negros';
  if (name.includes('império rubro') || name.includes('imperio rubro') || clean === 'imperio_rubro_negro') return 'imperio_rubro_negro';
  if (name.includes('vargens') || clean.includes('vargens')) return 'unidos_das_vargens';
  if (name.includes('raízes do favo') || name.includes('raizes do favo') || clean.includes('raizes_do_favo')) return 'grbc_raizes_do_favo_de_acari';
  if (name.includes('favo') || clean.includes('favo')) return 'favo_de_acari';
  if (name.includes('inferno verde') || clean === 'inferno_verde') return 'inferno_verde';
  if (name.includes('unidos da zona sul') || clean === 'unidos_da_zona_sul') return 'unidos_da_zona_sul';
  if (name.includes('capricho do centenário') || name.includes('capricho do centenario') || clean === 'capricho_do_centenario') return 'capricho_do_centenario';
  if (name.includes('união do centenário') || name.includes('uniao do centenario') || clean === 'uniao_do_centenario') return 'uniao_do_centenario';
  if (name.includes('unidos do éden') || name.includes('unidos do eden') || clean === 'unidos_do_eden') return 'unidos_do_eden';
  if (name.includes('sai quem pode') || clean === 'sai_quem_pode') return 'sai_quem_pode';
  if (name.includes('acadêmicos do engenho de dentro') || name.includes('academicos do engenho de dentro') || clean === 'academicos_do_engenho_de_dentro') return 'academicos_do_engenho_de_dentro';
  if (name.includes('acadêmicos de bonsucesso') || name.includes('academicos de bonsucesso') || clean === 'academicos_de_bonsucesso') return 'academicos_de_bonsucesso';
  if (name.includes('paz, música e alegria') || name.includes('paz musica e alegria') || clean === 'paz_musica_e_alegria') return 'paz_musica_e_alegria';
  if (name.includes('aprendizes da gávea') || name.includes('aprendizes da gavea') || clean === 'aprendizes_da_gavea') return 'aprendizes_da_gavea';
  if (name.includes('coqueiro') || clean === 'unidos_do_coqueiro') return 'unidos_do_coqueiro';
  if (name.includes('paraíso da floresta') || name.includes('paraiso da floresta') || clean === 'paraiso_da_floresta') return 'paraiso_da_floresta';
  if (name.includes('boa união') || name.includes('boa uniao') || name.includes('coelho da rocha') || clean === 'boa_uniao_de_coelho_da_rocha') return 'boa_uniao_de_coelho_da_rocha';
  if (name.includes('coroado') || clean === 'coroado_jacarepagua' || clean === 'coroado_de_jacarepagua') return 'coroado_jacarepagua';
  if (name.includes('delírio') || name.includes('delirio') || clean === 'delirio_da_zona_oeste') return 'delirio_da_zona_oeste';
  if ((name.includes('união de campo grande') || name.includes('uniao de campo grande')) && name.includes('2015')) return 'uniao_de_campo_grande_2015';
  if (clean === 'uniao_de_campo_grande_2015') return 'uniao_de_campo_grande_2015';
  if (name.includes('unidos de queimados') || name.includes('queimados') || clean === 'unidos_de_queimados') return 'unidos_de_queimados';
  if (name.includes('guerreiros de jacarepaguá') || name.includes('guerreiros de jacarepagua') || clean === 'guerreiros_de_jacarepagua') return 'guerreiros_de_jacarepagua';
  if (name.includes('embalo do engenho novo') || name.includes('embalo') || clean === 'embalo_do_engenho_novo') return 'embalo_do_engenho_novo';
  if (name.includes('colibri') || clean === 'colibri_de_mesquita') return 'colibri_de_mesquita';
  if (name.includes('chora na rampa') || clean === 'chora_na_rampa') return 'chora_na_rampa';
  if (name.includes('acadêmicos de pilares') || name.includes('academicos de pilares') || clean === 'academicos_de_pilares') return 'academicos_de_pilares';
  if (name.includes('três corações') || name.includes('tres coracoes') || clean === 'unidos_de_tres_coracoes') return 'unidos_de_tres_coracoes';
  if (name.includes('cinelândia') || name.includes('cinelandia') || clean === 'bohemios_da_cinelandia') return 'bohemios_da_cinelandia';
  if (name.includes('samba é nosso') || name.includes('samba e nosso') || clean === 'samba_e_nosso') return 'samba_e_nosso';

  return clean || name.replace(/\s+/g, '_');
}

/**
 * Computa o ranking de participações para qualquer divisão solicitada
 */
export function computeDivisionParticipationsList(
  division: ParticipationsDivisionId,
  allSchools: School[] = INITIAL_SCHOOLS,
  inGameHistory: YearHistory[] = []
): GroupParticipationRecord[] {
  const effectiveSchools = allSchools && allSchools.length > 0 ? allSchools : INITIAL_SCHOOLS;
  const schoolsMap = new Map<string, School>();
  effectiveSchools.forEach((s) => schoolsMap.set(s.id, s));

  const participationsMap = new Map<
    string,
    {
      schoolId: string;
      schoolName: string;
      years: Set<number>;
      titlesCount: number;
      vicesCount: number;
    }
  >();

  const getOrCreate = (rawId?: string, rawName?: string) => {
    const sId = resolveSchoolId(rawId || '', rawName, schoolsMap);
    if (!participationsMap.has(sId)) {
      const sch = schoolsMap.get(sId);
      participationsMap.set(sId, {
        schoolId: sId,
        schoolName: sch ? cleanSchoolName(sch) : rawName || sId,
        years: new Set<number>(),
        titlesCount: 0,
        vicesCount: 0
      });
    }
    return participationsMap.get(sId)!;
  };

  // 1. GRUPO ESPECIAL
  if (division === 'especial') {
    // Processa todos os anos catalogados oficiais (1932 a 2026)
    Object.entries(OFFICIAL_LIESA_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
      const yr = Number(yrStr);
      if (yr === 2021 || !standings || standings.length === 0) return;

      standings.forEach((st) => {
        const item = getOrCreate(st.schoolId, st.schoolName);
        item.years.add(yr);
        if (!st.isHorsConcours) {
          if (st.rank === 1) item.titlesCount++;
          else if (st.rank === 2) item.vicesCount++;
          if (yr === 1984 && item.schoolId === 'mangueira') item.titlesCount++;
          if (yr === 1984 && item.schoolId === 'portela') item.vicesCount++;
        }
      });
    });

    // Processa anos decorridos no save (> 2026)
    inGameHistory.forEach((h) => {
      if (h.year > 2026 && h.especialStandings && h.especialStandings.length > 0) {
        h.especialStandings.forEach((st) => {
          if (!st.schoolId && !st.schoolName) return;
          const item = getOrCreate(st.schoolId, st.schoolName);
          item.years.add(h.year);
          if (st.rank === 1) item.titlesCount++;
          else if (st.rank === 2) item.vicesCount++;
        });
      }
    });
  }

  // 2. SÉRIE OURO
  else if (division === 'ouro') {
    // Registros históricos canônicos (títulos e vices da Série Ouro)
    Object.entries(HISTORICAL_CARNAVAL_RECORDS).forEach(([id, rec]) => {
      if ((rec.ouroYears && rec.ouroYears.length > 0) || (rec.ouroRunnerUpYears && rec.ouroRunnerUpYears.length > 0)) {
        const sch = schoolsMap.get(id);
        const item = getOrCreate(id, sch ? sch.name : undefined);
        rec.ouroYears?.forEach((y) => {
          item.years.add(y);
          item.titlesCount++;
        });
        rec.ouroRunnerUpYears?.forEach((y) => {
          item.years.add(y);
          item.vicesCount++;
        });
      }
    });

    // Resultados oficiais catalogados da Série Ouro (ex: 2026 e anteriores)
    Object.entries(OFFICIAL_OURO_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
      const yr = Number(yrStr);
      standings.forEach((st) => {
        const item = getOrCreate(st.schoolId, st.schoolName);
        const alreadyHadYear = item.years.has(yr);
        item.years.add(yr);
        if (st.rank === 1 && !alreadyHadYear && !st.isHorsConcours) item.titlesCount++;
        else if (st.rank === 2 && !alreadyHadYear && !st.isHorsConcours) item.vicesCount++;
      });
    });

    // In-game history (temporadas do save)
    inGameHistory.forEach((h) => {
      if (h.ouroStandings && h.ouroStandings.length > 0) {
        h.ouroStandings.forEach((st) => {
          const item = getOrCreate(st.schoolId, st.schoolName);
          const alreadyHadYear = item.years.has(h.year);
          item.years.add(h.year);
          if (st.rank === 1 && !alreadyHadYear) item.titlesCount++;
          else if (st.rank === 2 && !alreadyHadYear) item.vicesCount++;
        });
      }
    });
  }

  // 3. SÉRIE PRATA
  else if (division === 'prata') {
    Object.entries(HISTORICAL_CARNAVAL_RECORDS).forEach(([id, rec]) => {
      if ((rec.prataYears && rec.prataYears.length > 0) || (rec.prataRunnerUpYears && rec.prataRunnerUpYears.length > 0)) {
        const sch = schoolsMap.get(id);
        const item = getOrCreate(id, sch ? sch.name : undefined);
        rec.prataYears?.forEach((y) => {
          item.years.add(y);
          item.titlesCount++;
        });
        rec.prataRunnerUpYears?.forEach((y) => {
          item.years.add(y);
          item.vicesCount++;
        });
      }
    });

    // Resultados oficiais catalogados da Série Prata (ex: 2026 e anteriores)
    Object.entries(OFFICIAL_PRATA_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
      const yr = Number(yrStr);
      standings.forEach((st) => {
        const item = getOrCreate(st.schoolId, st.schoolName);
        const alreadyHadYear = item.years.has(yr);
        item.years.add(yr);
        if (st.rank === 1 && !alreadyHadYear && !st.isHorsConcours) item.titlesCount++;
        else if (st.rank === 2 && !alreadyHadYear && !st.isHorsConcours) item.vicesCount++;
      });
    });

    inGameHistory.forEach((h) => {
      if (h.prataStandings && h.prataStandings.length > 0) {
        h.prataStandings.forEach((st) => {
          const item = getOrCreate(st.schoolId, st.schoolName);
          const alreadyHadYear = item.years.has(h.year);
          item.years.add(h.year);
          if (st.rank === 1 && !alreadyHadYear) item.titlesCount++;
          else if (st.rank === 2 && !alreadyHadYear) item.vicesCount++;
        });
      }
    });
  }

  // 4. SÉRIE BRONZE
  else if (division === 'bronze') {
    Object.entries(HISTORICAL_CARNAVAL_RECORDS).forEach(([id, rec]) => {
      if ((rec.bronzeYears && rec.bronzeYears.length > 0) || (rec.bronzeRunnerUpYears && rec.bronzeRunnerUpYears.length > 0)) {
        const sch = schoolsMap.get(id);
        const item = getOrCreate(id, sch ? sch.name : undefined);
        rec.bronzeYears?.forEach((y) => {
          item.years.add(y);
          item.titlesCount++;
        });
        rec.bronzeRunnerUpYears?.forEach((y) => {
          item.years.add(y);
          item.vicesCount++;
        });
      }
    });

    // Resultados oficiais catalogados da Série Bronze (ex: 2026 e anteriores)
    Object.entries(OFFICIAL_BRONZE_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
      const yr = Number(yrStr);
      standings.forEach((st) => {
        const item = getOrCreate(st.schoolId, st.schoolName);
        const alreadyHadYear = item.years.has(yr);
        item.years.add(yr);
        if (st.rank === 1 && !alreadyHadYear && !st.isHorsConcours) item.titlesCount++;
        else if (st.rank === 2 && !alreadyHadYear && !st.isHorsConcours) item.vicesCount++;
      });
    });

    inGameHistory.forEach((h) => {
      if (h.bronzeStandings && h.bronzeStandings.length > 0) {
        h.bronzeStandings.forEach((st) => {
          const item = getOrCreate(st.schoolId, st.schoolName);
          const alreadyHadYear = item.years.has(h.year);
          item.years.add(h.year);
          if (st.rank === 1 && !alreadyHadYear) item.titlesCount++;
          else if (st.rank === 2 && !alreadyHadYear) item.vicesCount++;
        });
      }
    });
  }

  // 5. GRUPO DE AVALIAÇÃO
  else if (division === 'avaliacao') {
    // Registros consolidados de Avaliação (1989-2026)
    OFFICIAL_AVALIACAO_YEARLY_RESULTS.forEach((yrRes) => {
      yrRes.champions.forEach((c) => {
        const item = getOrCreate(c.schoolId, c.schoolName);
        item.years.add(yrRes.year);
        item.titlesCount++;
      });
      yrRes.runnerUps.forEach((r) => {
        const item = getOrCreate(r.schoolId, r.schoolName);
        item.years.add(yrRes.year);
        item.vicesCount++;
      });
    });

    Object.entries(OFFICIAL_AVALIACAO_RECORDS_BY_SCHOOL).forEach(([sId, rec]) => {
      const sch = schoolsMap.get(sId);
      const item = getOrCreate(sId, sch ? sch.name : undefined);
      rec.titleYears?.forEach((y) => item.years.add(y));
      rec.runnerUpYears?.forEach((y) => item.years.add(y));
    });

    // Resultados oficiais catalogados do Grupo de Avaliação (ex: 2026 e anteriores)
    Object.entries(OFFICIAL_AVALIACAO_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
      const yr = Number(yrStr);
      standings.forEach((st) => {
        const item = getOrCreate(st.schoolId, st.schoolName);
        const alreadyHadYear = item.years.has(yr);
        item.years.add(yr);
        if (st.rank === 1 && !alreadyHadYear && !st.isHorsConcours) item.titlesCount++;
        else if (st.rank === 2 && !alreadyHadYear && !st.isHorsConcours) item.vicesCount++;
      });
    });

    inGameHistory.forEach((h) => {
      if (h.avaliacaoStandings && h.avaliacaoStandings.length > 0) {
        h.avaliacaoStandings.forEach((st) => {
          const item = getOrCreate(st.schoolId, st.schoolName);
          const alreadyHadYear = item.years.has(h.year);
          item.years.add(h.year);
          if (st.rank === 1 && !alreadyHadYear) item.titlesCount++;
          else if (st.rank === 2 && !alreadyHadYear) item.vicesCount++;
        });
      }
    });
  }

  // 6. GRUPO E (SEXTA DIVISÃO — INATIVO DESDE 2019)
  else if (division === 'grupo_e') {
    OFFICIAL_GRUPO_E_YEARLY_RESULTS.forEach((yrRes) => {
      yrRes.champions.forEach((c) => {
        const item = getOrCreate(c.schoolId, c.schoolName);
        item.years.add(yrRes.year);
        item.titlesCount++;
      });
      yrRes.runnerUps.forEach((r) => {
        const item = getOrCreate(r.schoolId, r.schoolName);
        item.years.add(yrRes.year);
        item.vicesCount++;
      });
    });

    Object.entries(OFFICIAL_GRUPO_E_RECORDS_BY_SCHOOL).forEach(([sId, rec]) => {
      const sch = schoolsMap.get(sId);
      const item = getOrCreate(sId, sch ? sch.name : undefined);
      rec.titleYears?.forEach((y) => item.years.add(y));
      rec.runnerUpYears?.forEach((y) => item.years.add(y));
    });

    Object.entries(OFFICIAL_GRUPO_E_HISTORICAL_STANDINGS).forEach(([yrStr, standings]) => {
      const yr = Number(yrStr);
      standings.forEach((st) => {
        const item = getOrCreate(st.schoolId, st.schoolName);
        const alreadyHadYear = item.years.has(yr);
        item.years.add(yr);
        if (st.rank === 1 && !alreadyHadYear && !st.isHorsConcours) item.titlesCount++;
        else if (st.rank === 2 && !alreadyHadYear && !st.isHorsConcours) item.vicesCount++;
      });
    });
  }

  // Converte para array ordenado
  const list = Array.from(participationsMap.values())
    .filter((item) => item.years.size > 0)
    .map((item) => {
      const sortedYears = Array.from(item.years).sort((a, b) => b - a);
      const sch = schoolsMap.get(item.schoolId);
      return {
        schoolId: item.schoolId,
        schoolName: sch ? cleanSchoolName(sch) : item.schoolName,
        school: sch,
        totalParticipations: sortedYears.length,
        years: sortedYears,
        firstYear: sortedYears.length > 0 ? sortedYears[sortedYears.length - 1] : 0,
        lastYear: sortedYears.length > 0 ? sortedYears[0] : 0,
        titlesCount: item.titlesCount,
        vicesCount: item.vicesCount,
        currentDivision: sch?.division,
        isCurrentlyInGroup: division !== 'grupo_e' && sch?.division === division
      };
    });

  list.sort((a, b) => {
    if (b.totalParticipations !== a.totalParticipations) {
      return b.totalParticipations - a.totalParticipations;
    }
    if (b.titlesCount !== a.titlesCount) {
      return b.titlesCount - a.titlesCount;
    }
    if (b.vicesCount !== a.vicesCount) {
      return b.vicesCount - a.vicesCount;
    }
    if (b.lastYear !== a.lastYear) {
      return b.lastYear - a.lastYear;
    }
    return a.schoolName.localeCompare(b.schoolName);
  });

  return list.map((item, idx) => ({
    ...item,
    position: idx + 1
  }));
}
