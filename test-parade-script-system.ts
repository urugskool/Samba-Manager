/**
 * Testes automatizados dos 6 cenários obrigatórios do Sistema de Criação e Execução do Roteiro de Desfile
 * Execução: npx tsx test-parade-script-system.ts
 */

import assert from 'node:assert/strict';
import { INITIAL_SCHOOLS } from './src/data/carnavalData';
import { Enredo, School } from './src/types/carnaval';
import {
  ParadeScript,
  ParadeScriptService
} from './src/services/paradeScriptService';
import { EnredoResearchDossier } from './src/services/enredoResearchService';
import { SimulationEngine } from './src/services/simulationEngine';

async function runTests() {
  console.log('=== Iniciando testes do Sistema de Roteiro de Desfile ===\n');

  const baseSchool: School = JSON.parse(JSON.stringify(INITIAL_SCHOOLS[0]));
  assert.ok(baseSchool, 'Escola base deve existir em INITIAL_SCHOOLS');

  const sampleDossier: EnredoResearchDossier = {
    theme: 'Guanabara: Espelho das Águas e Memória do Rio',
    detectedGenre: 'Histórico',
    historicalContext:
      'A Baía de Guanabara abrigou aldeias Tupinambás no século XVI, navegações coloniais no Cais do Valongo, pescadores artesanais da Ilha de Paquetá e a luta contemporânea pela preservação das águas.',
    centralFigures: ['Arariboia', 'Tia Ciata', 'Pescadores de Paquetá'],
    iconography: ['Espelho d’água azul-turquesa', 'Redes trançadas', 'Conchas e corais'],
    dramaticTension:
      'Celebrar a memória ancestral da Guanabara enquanto se convoca a cidade para preservar suas águas vivas.',
    recommendedPalette: {
      name: 'Águas da Baía',
      colors: ['#0284c7', '#0f766e', '#eab308'],
      concept: 'Contraste entre o azul-marinho profundo e o dourado do amanhecer carioca.'
    },
    researchHighlights: [
      'As águas ancestrais Tupinambás e a fundação junto à baía.',
      'Portos, canoas de pesca de Paquetá e a resistência cultural do Cais do Valongo.',
      'O pacto ambiental pelo renascer das águas da Guanabara.'
    ],
    approaches: [],
    sourceType: 'ia'
  };

  const approvedEnredo: Enredo = {
    id: 'enr_custom_test_2027',
    title: 'Guanabara: Espelho das Águas e Memória do Rio',
    themeType: 'Histórico',
    synopsis:
      'Nas águas ancestrais da Guanabara nascem os cantos de Arariboia e dos povos originários. Entre cais, barcos e redes dos pescadores de Paquetá, floresce a cultura do litoral carioca. No grande encerramento, a escola clama pela preservação e celebra o renascer cristalino da baía.',
    cost: 150000,
    qualityBoost: 12,
    proponent: 'Carnavalesco',
    researchDossier: sampleDossier
  };

  // =========================================================================
  // CENÁRIO 1: Criar um roteiro a partir de uma sinopse aprovada + pesquisa
  // =========================================================================
  console.log('1) Testando criação de roteiro a partir de sinopse aprovada e pesquisa...');
  const proposal = await ParadeScriptService.generateScriptProposal(
    baseSchool,
    approvedEnredo,
    sampleDossier,
    baseSchool.division,
    { forceOffline: true }
  );

  const draftScript = proposal.script;
  assert.equal(draftScript.status, 'rascunho', 'Roteiro inicial deve nascer como rascunho');
  assert.ok(draftScript.narrativeInterpretation, 'Interpretação narrativa deve ser preenchida');
  assert.equal(
    draftScript.narrativeInterpretation?.hasResearchSource,
    true,
    'Deve reconhecer que há pesquisa vinculada'
  );
  assert.ok(
    (draftScript.narrativeInterpretation?.researchedReferences.characters.length || 0) > 0,
    'Deve extrair personagens da pesquisa'
  );
  assert.ok(draftScript.setores.length >= 3, 'Deve gerar setores narrativos (abertura, desenvolvimento, encerramento)');
  assert.equal(draftScript.setores[0].narrativeStage, 'abertura', 'Primeiro setor deve ser abertura');
  assert.equal(
    draftScript.setores[draftScript.setores.length - 1].narrativeStage,
    'encerramento',
    'Último setor deve ser encerramento'
  );
  assert.ok(
    draftScript.elements.some((e) => e.type === 'comissao_frente'),
    'Deve conter Comissão de Frente'
  );
  assert.ok(
    draftScript.elements.some((e) => e.type === 'ala'),
    'Deve conter Alas'
  );
  assert.ok(
    draftScript.elements.some((e) => e.type === 'abre_alas' || e.type === 'alegoria'),
    'Deve conter Alegorias'
  );
  assert.ok(
    draftScript.elements.some((e) => e.type === 'casal_mspb') &&
      draftScript.elements.some((e) => e.type === 'bateria') &&
      draftScript.elements.some((e) => e.type === 'baianas'),
    'Deve conter Casal MS/PB, Bateria e Baianas'
  );

  // Verifica proveniência distinta (pesquisa / sinopse / sugestao_criativa) e dimensões "A definir"
  const origins = new Set(draftScript.elements.map((e) => e.sourceOrigin));
  assert.ok(
    origins.has('pesquisa') || origins.has('sinopse'),
    'Elementos devem referenciar pesquisa ou sinopse'
  );
  assert.ok(
    origins.has('sugestao_criativa'),
    'Ideias complementares novas devem ser identificadas como sugestao_criativa'
  );
  const floats = draftScript.elements.filter((e) => e.isAllegoryOrTripod);
  assert.ok(floats.length > 0, 'Deve haver alegorias/tripés');
  floats.forEach((f) => {
    assert.equal(f.dimensions, 'A definir', `Alegoria/tripé "${f.name}" deve ter dimensões "A definir"`);
  });
  console.log('   OK -> Cenário 1 aprovado!\n');

  // =========================================================================
  // CENÁRIO 2: Editar e regenerar somente uma ala, sem alterar os demais elementos
  // =========================================================================
  console.log('2) Testando edição e regeneração de apenas UMA ala (com proteção de item manual)...');
  const targetAla = draftScript.elements.find((e) => e.type === 'ala');
  assert.ok(targetAla, 'Deve existir ao menos uma ala no roteiro');

  // Marca a ala como editada manualmente pelo jogador
  const editedDraft: ParadeScript = {
    ...draftScript,
    elements: draftScript.elements.map((el) =>
      el.id === targetAla.id
        ? {
            ...el,
            name: 'Ala Editada Manualmente — Pescadores de Paquetá',
            description: 'Descrição manual criada pelo jogador.',
            isManual: true
          }
        : el
    )
  };

  // Tentar regenerar item manual SEM confirmação explícita deve ser bloqueado
  let blockedManualOverwrite = false;
  try {
    await ParadeScriptService.regenerateSingleElement(
      editedDraft,
      targetAla.id,
      baseSchool,
      sampleDossier,
      { forceOffline: true, allowOverwriteManual: false }
    );
  } catch {
    blockedManualOverwrite = true;
  }
  assert.equal(
    blockedManualOverwrite,
    true,
    'Não pode substituir elemento manual sem confirmação explícita'
  );

  // Agora regenera COM confirmação explícita e garante que NENHUM outro elemento mudou
  const snapshotOtherElements = editedDraft.elements
    .filter((e) => e.id !== targetAla.id)
    .map((e) => JSON.stringify(e));

  const regenRes = await ParadeScriptService.regenerateSingleElement(
    editedDraft,
    targetAla.id,
    baseSchool,
    sampleDossier,
    { forceOffline: true, allowOverwriteManual: true }
  );

  const afterOtherElements = regenRes.script.elements
    .filter((e) => e.id !== targetAla.id)
    .map((e) => JSON.stringify(e));

  assert.deepEqual(
    afterOtherElements,
    snapshotOtherElements,
    'Regenerar uma única ala NÃO pode alterar nenhum outro elemento'
  );
  assert.notEqual(
    regenRes.updatedElement.name,
    'Ala Editada Manualmente — Pescadores de Paquetá',
    'A ala regenerada deve ter recebido uma nova proposta'
  );
  console.log('   OK -> Cenário 2 aprovado!\n');

  // =========================================================================
  // CENÁRIO 3: Confirmar roteiro e encontrá-lo no barracão e na ordem de desfile
  // =========================================================================
  console.log('3) Testando confirmação no barracão, ordem de desfile e conferência pré-desfile...');
  // Rejeita um elemento opcional e edita outro manualmente antes de confirmar
  const optionalAla = regenRes.script.elements.find(
    (e) => e.type === 'ala' && e.id !== targetAla.id
  );
  const scriptReadyToConfirm: ParadeScript = {
    ...regenRes.script,
    elements: regenRes.script.elements.map((el) => {
      if (optionalAla && el.id === optionalAla.id) {
        return { ...el, reviewStatus: 'rejeitado' };
      }
      if (el.id === targetAla.id) {
        return {
          ...el,
          name: 'Ala Final Confirmada — Guardiões da Baía',
          reviewStatus: 'aceito',
          isManual: true
        };
      }
      return { ...el, reviewStatus: 'aceito' };
    })
  };

  const confirmedScript = ParadeScriptService.confirmScriptForBarracao(
    scriptReadyToConfirm,
    baseSchool
  );

  assert.equal(confirmedScript.status, 'confirmado', 'Status do roteiro deve ser confirmado');
  const acceptedElements = confirmedScript.elements.filter((e) => e.reviewStatus !== 'rejeitado');
  assert.ok(acceptedElements.length > 0, 'Deve haver elementos aceitos no barracão');

  acceptedElements.forEach((el) => {
    assert.ok(el.barracaoProduction, `Elemento "${el.name}" deve ter vínculo de produção no barracão`);
    assert.equal(
      el.barracaoProduction?.status,
      'planejado',
      'Nenhum elemento pode ser marcado como concluído automaticamente'
    );
    assert.equal(
      el.barracaoProduction?.costSource,
      'estimativa',
      'Custo inicial não definido pelo jogador deve ser claramente identificado como estimativa'
    );
    assert.equal(
      el.barracaoProduction?.deadlineSource,
      'estimativa',
      'Prazo inicial deve ser claramente identificado como estimativa'
    );
    assert.ok(el.barracaoProduction?.responsible, 'Responsável deve ser preenchido a partir da equipe');
  });

  // Atualiza um item no barracão (em_construcao + custo/prazo definidos pelo jogador)
  const updatedBarracaoScript = ParadeScriptService.updateBarracaoElementProduction(
    confirmedScript,
    targetAla.id,
    {
      status: 'em_construcao',
      cost: 48500,
      costSource: 'definido',
      deadline: '15/01/2027',
      deadlineSource: 'definido',
      responsible: 'Ateliê da Comunidade',
      notes: 'Tecidos comprados e corte iniciado.'
    }
  );

  const schoolWithConfirmed: School = {
    ...baseSchool,
    currentEnredo: approvedEnredo,
    customParadeScript: updatedBarracaoScript
  };

  // Verifica que a Avenida consulta exatamente o roteiro confirmado, excluindo itens rejeitados
  const fetchedScript = ParadeScriptService.getOrGenerateParadeScript(
    schoolWithConfirmed,
    schoolWithConfirmed.division
  );
  const avenueOrder = ParadeScriptService.getOrderedAvenueElements(fetchedScript);
  assert.equal(
    avenueOrder.length,
    acceptedElements.length,
    'Ordem da Avenida deve incluir exatamente os elementos aceitos do roteiro confirmado'
  );
  if (optionalAla) {
    assert.equal(
      avenueOrder.some((e) => e.id === optionalAla.id),
      false,
      'Elemento rejeitado não pode entrar na ordem de desfile'
    );
  }
  assert.ok(
    avenueOrder.some((e) => e.name === 'Ala Final Confirmada — Guardiões da Baía'),
    'Elemento editado e confirmado deve aparecer na ordem da Avenida'
  );

  // Conferência pré-desfile
  const checklist = ParadeScriptService.buildPreParadeChecklist(
    updatedBarracaoScript,
    schoolWithConfirmed
  );
  assert.equal(checklist.isConfirmed, true, 'Conferência deve reconhecer roteiro confirmado');
  assert.equal(checklist.barracaoSummary.em_construcao, 1, 'Deve contabilizar 1 item em construção');
  assert.equal(checklist.barracaoSummary.concluido, 0, 'Deve contabilizar 0 itens concluídos');
  assert.equal(
    checklist.barracaoSummary.pendingElements.length,
    acceptedElements.length,
    'Todos os itens não concluídos devem aparecer como pendentes'
  );
  assert.ok(
    checklist.noteOnSpatialLimits.toLowerCase().includes('mapeamento'),
    'Deve informar que distâncias/tempos/recuos ficam para etapa de mapeamento das avenidas'
  );

  // Verifica que a apuração não aplica penalidades novas nem quebra com customParadeScript
  const [scoreWithoutScript] = SimulationEngine.simulateDivisionParades([baseSchool]);
  const [scoreWithScript] = SimulationEngine.simulateDivisionParades([schoolWithConfirmed]);
  assert.ok(scoreWithoutScript.totalScore > 0 && scoreWithScript.totalScore > 0, 'Simulação de notas permanece intacta');
  console.log('   OK -> Cenário 3 aprovado!\n');

  // =========================================================================
  // CENÁRIO 4: Carregar um save antigo que não tenha roteiro
  // =========================================================================
  console.log('4) Testando compatibilidade com save antigo sem roteiro nem dossiê de pesquisa...');
  const legacySchool: School = JSON.parse(JSON.stringify(INITIAL_SCHOOLS[1]));
  delete legacySchool.customParadeScript;
  if (legacySchool.currentEnredo) {
    delete legacySchool.currentEnredo.researchDossier;
  }

  // Simula carregamento de save antigo
  const legacyParsed: School = JSON.parse(JSON.stringify(legacySchool));
  assert.equal(legacyParsed.customParadeScript, undefined, 'Save antigo não possui customParadeScript');
  const legacyScript = ParadeScriptService.getOrGenerateParadeScript(legacyParsed, legacyParsed.division);
  assert.ok(legacyScript.elements.length > 0, 'Save antigo deve funcionar normalmente ao consultar roteiro');
  const legacyChecklist = ParadeScriptService.buildPreParadeChecklist(legacyScript, legacyParsed);
  assert.ok(legacyChecklist.orderedElements.length > 0, 'Conferência pré-desfile funciona com save antigo');
  console.log('   OK -> Cenário 4 aprovado!\n');

  // =========================================================================
  // CENÁRIO 5: Reabrir um save com roteiro já editado e confirmar persistência
  // =========================================================================
  console.log('5) Testando persistência de save com roteiro editado e dados do barracão...');
  const serializedSave = JSON.stringify({
    version: '1.0',
    savedAt: Date.now(),
    state: {
      currentYear: 2027,
      schools: [schoolWithConfirmed, legacySchool]
    }
  });
  const reopenedSave = JSON.parse(serializedSave);
  const reopenedSchool: School = reopenedSave.state.schools[0];
  assert.ok(reopenedSchool.customParadeScript, 'Roteiro salvo deve permanecer após reabrir o save');
  const normalizedReopened = ParadeScriptService.normalizeParadeScript(
    reopenedSchool.customParadeScript,
    reopenedSchool
  );
  const persistedAla = normalizedReopened.elements.find((e) => e.id === targetAla.id);
  assert.ok(persistedAla, 'Ala editada deve existir após reabrir o save');
  assert.equal(
    persistedAla?.name,
    'Ala Final Confirmada — Guardiões da Baía',
    'Nome editado da ala deve ser mantido'
  );
  assert.equal(persistedAla?.isManual, true, 'Flag isManual deve ser mantida');
  assert.equal(persistedAla?.barracaoProduction?.status, 'em_construcao', 'Status do barracão deve ser mantido');
  assert.equal(persistedAla?.barracaoProduction?.cost, 48500, 'Custo definido pelo jogador deve ser mantido');
  assert.equal(persistedAla?.barracaoProduction?.costSource, 'definido', 'Origem do custo deve ser mantida');
  assert.equal(persistedAla?.barracaoProduction?.deadline, '15/01/2027', 'Prazo definido deve ser mantido');
  assert.equal(
    persistedAla?.barracaoProduction?.responsible,
    'Ateliê da Comunidade',
    'Responsável editado deve ser mantido'
  );
  assert.equal(
    reopenedSchool.currentEnredo?.researchDossier?.theme,
    sampleDossier.theme,
    'Dossiê de pesquisa vinculado ao enredo deve ser mantido'
  );
  console.log('   OK -> Cenário 5 aprovado!\n');

  // =========================================================================
  // CENÁRIO 6: Simular sem IA disponível e garantir modo manual completo
  // =========================================================================
  console.log('6) Testando comportamento sem IA disponível (aviso honesto + criação/edição manual)...');
  const originalFetch = globalThis.fetch;
  try {
    // Simula backend retornando IA indisponível
    globalThis.fetch = (async () =>
      ({
        ok: true,
        status: 200,
        json: async () => ({
          aiAvailable: false,
          error: 'Serviço de IA indisponível neste ambiente.'
        })
      }) as Response) as typeof fetch;

    const aiStatus = await ParadeScriptService.checkAiStatus();
    assert.equal(aiStatus.aiAvailable, false, 'checkAiStatus deve reportar aiAvailable: false');

    const offlineProposal = await ParadeScriptService.generateScriptProposal(
      baseSchool,
      approvedEnredo,
      sampleDossier,
      baseSchool.division
    );
    assert.equal(offlineProposal.aiAvailable, false, 'Deve informar claramente que a IA não foi usada');
    assert.ok(
      offlineProposal.aiNotice && offlineProposal.aiNotice.length > 10,
      'Deve fornecer aviso transparente sobre indisponibilidade da IA'
    );
    assert.notEqual(
      offlineProposal.script.generationMode,
      'ia',
      'Não pode marcar geração como IA quando IA não respondeu'
    );

    // Testa também a criação 100% manual do zero
    const manualTemplate = ParadeScriptService.createManualScriptTemplate(
      baseSchool,
      approvedEnredo,
      sampleDossier,
      baseSchool.division
    );
    assert.equal(manualTemplate.generationMode, 'manual', 'Template manual deve ter generationMode = manual');
    assert.equal(manualTemplate.aiAvailable, false, 'Template manual deve ter aiAvailable = false');
    assert.ok(
      manualTemplate.aiNotice?.toLowerCase().includes('sem geração por ia'),
      'Aviso do modo manual deve deixar explícito que não houve IA nem pesquisa externa'
    );

    // Adiciona uma ala manual e confirma no barracão
    const manualWithNewAla: ParadeScript = {
      ...manualTemplate,
      elements: [
        ...manualTemplate.elements,
        {
          id: 'manual_custom_ala_1',
          orderNumber: manualTemplate.elements.length + 1,
          type: 'ala',
          categoryLabel: 'Ala',
          name: 'Ala Autoral — Maré Cheia',
          sectorNumber: 2,
          sectorTitle: manualTemplate.setores[1].title,
          description: 'Criada totalmente no modo manual pelo jogador.',
          componentsCount: 40,
          sourceOrigin: 'sugestao_criativa',
          sourceReference: 'Criação manual do jogador',
          reviewStatus: 'aceito',
          isManual: true
        }
      ]
    };

    const confirmedManual = ParadeScriptService.confirmScriptForBarracao(
      manualWithNewAla,
      baseSchool
    );
    assert.equal(confirmedManual.status, 'confirmado', 'Roteiro manual deve poder ser confirmado no barracão');
    const orderedManual = ParadeScriptService.getOrderedAvenueElements(confirmedManual);
    assert.ok(
      orderedManual.some((e) => e.name === 'Ala Autoral — Maré Cheia'),
      'Ala criada manualmente deve aparecer na ordem da Avenida'
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
  console.log('   OK -> Cenário 6 aprovado!\n');

  console.log('=== TODOS OS 6 CENÁRIOS PASSARAM COM SUCESSO! ===');
}

runTests().catch((err) => {
  console.error('❌ Falha nos testes:', err);
  process.exit(1);
});
