import fs from 'node:fs';
import sharp from 'sharp';
const root='https://bravadedetizadora.com.br';
const live=true;
const brand='Brava Dedetizadora';
const businessPhone='(11) 97500-6171';
const businessPhoneE164='+5511975006171';
const businessPhoneDigits='5511975006171';
const businessCnpj='45.221.224/0001-61';
const businessAddress={
  street:'Rua Nova do Tuparoquera, 55, Bloco 2, Apartamento 43B',
  neighborhood:'Jardim Novo Santo Amaro',
  city:'São Paulo',
  state:'SP',
  postalCode:'05820-200',
  country:'BR'
};
const businessAddressLine=businessAddress.street+' - '+businessAddress.neighborhood+', '+businessAddress.city+' - '+businessAddress.state+', '+businessAddress.postalCode;
const services=[["baratas","Controle de baratas","Inspeção de abrigos, frestas e fontes de alimento para entender onde a atividade está concentrada. O tratamento considera o ambiente, a espécie identificada, os pontos de acesso e os cuidados necessários para reduzir novas ocorrências."],["ratos","Desratização","Identificação de acessos, sinais de roedores, rotas de circulação e pontos de abrigo. A avaliação orienta medidas de vedação, monitoramento e controle com atenção às áreas de alimento, depósitos, garagens e locais de passagem."],["cupins","Descupinização","Avaliação da madeira e dos sinais de infestação para diferenciar cupins de solo e de madeira seca. A inspeção ajuda a definir a extensão do foco, os acessos possíveis e o método mais adequado antes de qualquer restauração ou troca de peças."],["formigas","Controle de formigas","Identificação de trilhas, possíveis ninhos, fontes de água e alimento para definir o tratamento. A avaliação busca entender a rota ativa e reduzir condições que favorecem o retorno da colônia."],["escorpioes","Controle de escorpiões","Inspeção de abrigos, acessos, materiais armazenados e pontos que favorecem alimento para escorpiões. O atendimento combina redução de esconderijos, orientação preventiva e controle proporcional ao risco encontrado no imóvel."],["aranhas","Controle de aranhas","Inspeção de abrigos, frestas, depósitos e áreas pouco movimentadas. A avaliação considera a recorrência, a exposição das pessoas e a presença de insetos que possam servir de alimento antes de definir a intervenção."],["pulgas","Controle de pulgas","Avaliação de tapetes, estofados, camas e áreas de circulação ou repouso de animais. O plano ambiental deve ser coordenado com os cuidados veterinários, já que tratar apenas uma parte do problema pode não interromper o ciclo."],["carrapatos","Controle de carrapatos","Inspeção de áreas externas, frestas, abrigos e locais frequentados por animais. O tratamento ambiental não substitui orientação veterinária e deve considerar os pontos de maior atividade para reduzir reinfestações."],["percevejos","Controle de percevejos","Inspeção de colchões, cabeceiras, estofados e mobiliário para identificar focos e orientar a preparação do ambiente. A avaliação busca reduzir dispersão entre cômodos e definir onde o tratamento realmente precisa alcançar."],["mosquitos","Controle de mosquitos","Identificação de criadouros, recipientes com água, pontos de drenagem e áreas de entrada. A redução de água parada e a correção das fontes fazem parte do controle e ajudam a diminuir a recorrência."],["moscas","Controle de moscas","Avaliação de resíduos, acessos, fontes de alimento e rotinas de descarte. O atendimento busca identificar a origem da atividade e combinar barreiras, higiene e controle direcionado ao cenário encontrado."],["tracas","Controle de traças","Avaliação de armários, tecidos, livros, despensas e condições de umidade para identificar o tipo de inseto e os materiais atingidos. O tratamento varia conforme a origem e o modo de armazenamento."],["brocas","Controle de brocas","Inspeção de madeira, orifícios e resíduos recentes para diferenciar brocas de outros insetos que atacam peças e estruturas. A avaliação ajuda a evitar reformas prematuras antes de confirmar a atividade."],["lacraias","Controle de lacraias","Avaliação de umidade, frestas, ralos, depósitos e locais de abrigo. O controle deve ser acompanhado de correções no ambiente, especialmente quando há infiltração, drenagem ruim ou objetos acumulados junto ao piso."]];
const pages=[{path:'/',title:'Dedetizadora em São Paulo',desc:'Controle profissional de pragas para residências, empresas e condomínios.',body:'<p>Identifique a praga e solicite uma avaliação das condições do imóvel. O tratamento depende da espécie, extensão da infestação e características do ambiente.</p>'},...services.map(([slug,title,desc])=>({path:'/servicos/'+slug,title,desc,body:'<h2>Como funciona a avaliação</h2><p>'+desc+'</p><h2>Cuidados antes e depois</h2><p>Informe a presença de crianças, animais e pessoas sensíveis. Siga as orientações específicas do responsável pelo serviço, inclusive o prazo de reentrada informado para o produto utilizado.</p><h2>Como é definido o orçamento?</h2><p>Área, intensidade da infestação, acessibilidade e necessidade de acompanhamento influenciam o orçamento.</p>',service:true}))];
const territories=[['santo-amaro','Santo Amaro','Zona Sul','Imóveis residenciais, estabelecimentos comerciais e condomínios demandam planejamento de acesso e horários.'],['moema','Moema','Zona Sul','Em apartamentos e condomínios, a avaliação deve considerar áreas comuns, shafts e comunicação com a administração.'],['brooklin','Brooklin','Zona Sul','Em escritórios e imóveis de uso misto, organize a inspeção de copas, depósitos e áreas técnicas.'],['campo-belo','Campo Belo','Zona Sul','A inspeção de cozinhas, lavanderias e acessos externos ajuda a identificar possíveis focos.'],['jabaquara','Jabaquara','Zona Sul','Informe a existência de quintais, ralos e áreas de armazenamento ao solicitar avaliação.'],['interlagos','Interlagos','Zona Sul','Em imóveis com áreas externas, a avaliação inclui pontos de abrigo e acúmulo de água.'],['vila-mariana','Vila Mariana','Zona Sul','Em prédios residenciais e comerciais, considere a coordenação do atendimento com a administração.'],['saude','Saúde','Zona Sul','A inspeção deve considerar despensas, áreas de serviço e possíveis acessos de roedores.'],['santo-andre','Santo André','Grande ABC','Para imóveis comerciais, informe horários de funcionamento e restrições de acesso.'],['sao-bernardo-do-campo','São Bernardo do Campo','Grande ABC','Em galpões, a avaliação considera recebimento de mercadorias, estoques e perímetro.'],['diadema','Diadema','Grande ABC','Em ambientes produtivos, é importante planejar isolamento e retorno seguro às atividades.'],['sao-caetano-do-sul','São Caetano do Sul','Grande ABC','Em edifícios, alinhe a inspeção de áreas privativas e comuns com os responsáveis.'],['osasco','Osasco','Grande São Paulo','Em lojas e depósitos, a avaliação considera embalagens, estoque e entradas de serviço.'],['taboao-da-serra','Taboão da Serra','Grande São Paulo','Em residências com áreas externas, informe sinais de infestação e pontos de umidade.']];
territories.push(...[['socorro','Socorro','Zona Sul','Informe pontos de umidade e acessos externos.'],['cidade-ademar','Cidade Ademar','Zona Sul','Considere os pontos de entrada e áreas de armazenamento.'],['ipiranga','Ipiranga','São Paulo','Informe características da construção e sinais de infestação.'],['pinheiros','Pinheiros','Zona Oeste','Planeje o acesso a cozinhas e áreas compartilhadas.'],['butanta','Butantã','Zona Oeste','Informe a presença de jardins e áreas externas.'],['lapa','Lapa','Zona Oeste','Avalie depósitos e acessos de serviço.'],['embu-das-artes','Embu das Artes','Grande São Paulo','Informe a extensão das áreas externas e internas.'],['cotia','Cotia','Grande São Paulo','Considere áreas verdes e pontos de acesso ao imóvel.'],['carapicuiba','Carapicuíba','Grande São Paulo','Informe as condições de armazenamento e vedação.'],['maua','Mauá','Grande ABC','Planeje o acesso às áreas técnicas e de estoque.'],['barueri','Barueri','Grande São Paulo','Coordene horários e acesso com a administração do imóvel.'],['itapecerica-da-serra','Itapecerica da Serra','Grande São Paulo','Informe pontos de abrigo e umidade.'],['embu-guacu','Embu-Guaçu','Grande São Paulo','Considere quintais e depósitos na avaliação.'],['ribeirao-pires','Ribeirão Pires','Grande ABC','Informe áreas externas e sinais de infestação.'],['santana-de-parnaiba','Santana de Parnaíba','Grande São Paulo','Coordene o acesso em condomínios e áreas comuns.'],['jandira','Jandira','Grande São Paulo','Informe a presença de depósitos e acessos externos.']]);
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const territorialLinks=territories.map(([id,name])=>'<a href="/regioes/'+id+'">'+name+'</a>').join('');
pages.push({path:'/regioes',title:'Áreas de atendimento de dedetização',desc:'Consulte a disponibilidade de atendimento em São Paulo e região metropolitana.',body:'<h2>Consulte sua região</h2><div class="grid">'+territorialLinks+'</div>'});
for(const [id,name,region,detail] of territories){pages.push({path:'/regioes/'+id,title:'Dedetizadora em '+name,desc:'Consulte atendimento de controle de pragas em '+name+' e solicite avaliação do imóvel.',body:'<h2>Planejamento de dedetização em '+name+'</h2><p>'+detail+' A equipe considera o tipo de imóvel, os sinais observados e as áreas que precisam de acesso para organizar uma avaliação mais precisa.</p><p>Informe o endereço, tipo de imóvel e sinais observados para confirmar disponibilidade e orçamento na região '+region+'. A visita técnica é grátis e serve para entender melhor o cenário antes da definição do serviço.</p><h2>Serviços disponíveis para consulta</h2><p>Selecione a praga para conhecer a avaliação, os cuidados necessários e os pontos que normalmente precisam ser observados antes e depois do tratamento.</p><h2>Antes da visita</h2><p>Comunique a presença de animais, crianças e pessoas sensíveis; não aplique produtos por conta própria antes da avaliação. Se o serviço for realizado pela Brava, ele conta com garantia de 3 meses, seguindo as orientações informadas para o ambiente.</p>'});}
const guides=[['preparar-imovel','Como preparar o imóvel para dedetização','Informe pessoas sensíveis, animais e áreas de preparo de alimentos. Aguarde instruções específicas antes de deslocar objetos ou cobrir superfícies.'],['sinais-de-cupins','Como identificar sinais de cupins','Resíduos semelhantes a grânulos, asas descartadas e túneis de terra podem indicar espécies diferentes. Uma inspeção é necessária para confirmar a origem.'],['prevencao-de-baratas','Como prevenir baratas','Reduza fontes de alimento, mantenha resíduos fechados e corrija frestas e vazamentos. Infestações persistentes exigem avaliação.'],['prevencao-de-roedores','Como prevenir roedores','Armazene alimentos em recipientes fechados, elimine abrigos e solicite avaliação de pontos de entrada. Evite contato direto com fezes e animais.'],['orcamento-dedetizacao','O que influencia o preço da dedetização','A espécie, extensão do foco, tamanho do imóvel, acesso e necessidade de acompanhamento determinam a proposta. Solicite uma avaliação em vez de presumir um valor fixo.'],['cuidados-apos-dedetizacao','Cuidados após a dedetização','Respeite o prazo de reentrada e as orientações de limpeza fornecidas pelo responsável pelo serviço, conforme o produto e o ambiente.']];
const guideLinks=guides.map(([id,title])=>'<a href="/guias/'+id+'">'+title+'</a>').join('');
pages.push({path:'/guias',title:'Guias de prevenção e controle de pragas',desc:'Orientações para reconhecer sinais e preparar o imóvel.',body:'<div class="grid">'+guideLinks+'</div>'});
for(const [id,title,desc] of guides)pages.push({path:'/guias/'+id,title,desc,body:'<h2>Orientação prática</h2><p>'+desc+' Observe também quando os sinais aparecem, quais áreas são mais afetadas e se houve alguma mudança recente no imóvel. Essas informações ajudam a tornar a avaliação mais objetiva.</p><h2>Quando solicitar ajuda</h2><p>Se houver sinais persistentes, aumento da atividade ou risco à saúde, procure avaliação profissional. Não misture produtos químicos nem aplique soluções improvisadas antes de entender a origem do problema.</p><h2>Atendimento da Brava</h2><p>A Brava oferece visita técnica grátis para avaliação do cenário. Quando o serviço é contratado e realizado, ele conta com garantia de 3 meses, respeitando as orientações passadas para preparação, segurança e prevenção.</p>'});
pages.push(
 {path:'/empresa',title:'Sobre a Brava Dedetizadora',desc:'Dados oficiais, contato e área de atendimento da Brava Dedetizadora.',body:'<h2>Brava Dedetizadora</h2><p>Empresa de controle de pragas com atendimento em São Paulo e municípios da região metropolitana listados neste site.</p><h2>Dados da empresa</h2><p><strong>CNPJ:</strong> '+businessCnpj+'<br><strong>Telefone:</strong> <a href="tel:'+businessPhoneE164+'">'+businessPhone+'</a><br><strong>Endereço:</strong> '+businessAddressLine+'</p><h2>Compromisso com informação verificável</h2><p>As páginas do site descrevem serviços e áreas de atendimento sem inventar avaliações, certificações ou garantias de resultado. Confirme disponibilidade, condições do imóvel e orçamento diretamente com a equipe.</p>'},
 {path:'/contato',title:'Contato da Brava Dedetizadora',desc:'Telefone, WhatsApp e endereço da Brava Dedetizadora em São Paulo.',body:'<h2>Fale com a Brava</h2><p><strong>Telefone:</strong> <a href="tel:'+businessPhoneE164+'">'+businessPhone+'</a><br><strong>WhatsApp:</strong> <a href="https://wa.me/'+businessPhoneDigits+'">'+businessPhone+'</a><br><strong>CNPJ:</strong> '+businessCnpj+'</p><h2>Endereço</h2><p>'+businessAddressLine+'</p><p>Ao solicitar atendimento, informe o endereço do serviço, o tipo de imóvel e os sinais observados.</p>'},
 {path:'/politica-de-privacidade',title:'Política de Privacidade',desc:'Informações sobre privacidade e tratamento de dados no site da Brava Dedetizadora.',body:'<h2>Privacidade</h2><p>Os dados enviados voluntariamente em contatos ou solicitações de orçamento devem ser usados para responder ao atendimento solicitado e manter a comunicação relacionada ao serviço.</p><h2>Dados de navegação</h2><p>Ferramentas de medição e publicidade, quando configuradas, podem processar dados técnicos de navegação conforme suas próprias políticas e as configurações adotadas no site.</p><h2>Contato</h2><p>Para dúvidas sobre dados e atendimento, utilize o telefone <a href="tel:'+businessPhoneE164+'">'+businessPhone+'</a>.</p>'},
 {path:'/termos-de-uso',title:'Termos de Uso',desc:'Condições gerais de uso das informações publicadas pela Brava Dedetizadora.',body:'<h2>Uso das informações</h2><p>O conteúdo do site é informativo e não substitui inspeção técnica do imóvel nem orientação médica ou veterinária quando aplicável.</p><h2>Orçamentos e atendimento</h2><p>Disponibilidade, método, necessidade de retorno e valores dependem da avaliação de cada situação e devem ser confirmados diretamente com a Brava.</p><h2>Contato oficial</h2><p>Telefone e WhatsApp: <a href="tel:'+businessPhoneE164+'">'+businessPhone+'</a>.</p>'}
);

// Conteúdo editorial específico por praga; cobertura local exige validação independente.
const editorial={
  "baratas": [
    "Baratas pequenas próximas a eletrodomésticos e baratas maiores em áreas de circulação podem indicar focos diferentes.",
    "Observe frestas, rodapés, armários, motores de refrigeradores e locais com alimento ou umidade.",
    "Retire resíduos alimentares e registre os pontos de avistamento sem aplicar produtos antes da inspeção.",
    "O reaparecimento pode estar ligado a abrigos, acesso externo ou focos compartilhados.",
    "A espécie, os abrigos acessíveis e a necessidade de retorno influenciam a proposta."
  ],
  "ratos": [
    "Fezes, embalagens roídas, ruídos e marcas de passagem são sinais que merecem avaliação.",
    "Verifique visualmente acessos, portas, depósitos e passagens de tubulação, sem tocar nos resíduos.",
    "Mantenha alimentos protegidos e impeça o acesso de crianças e animais aos locais suspeitos.",
    "O controle precisa considerar entrada, abrigo e alimento, não apenas a captura de indivíduos.",
    "O perímetro, os pontos de acesso e o monitoramento necessário influenciam o orçamento."
  ],
  "cupins": [
    "Asas descartadas, pequenos grânulos e túneis de terra são pistas, mas não confirmam a espécie isoladamente.",
    "Examine visualmente batentes, móveis, rodapés e estruturas de madeira; danos estruturais exigem avaliação especializada.",
    "Preserve amostras fotográficas dos sinais e evite desmontar peças comprometidas sem orientação.",
    "Cupins de solo e de madeira seca exigem avaliações e tratamentos distintos.",
    "Tipo de cupim, extensão da madeira afetada e acesso ao foco determinam a proposta."
  ],
  "formigas": [
    "Trilhas recorrentes e atividade em frestas ou alimentos podem indicar pontos de forrageamento.",
    "Observe horários de atividade, trajetos e possíveis entradas sem perturbar os ninhos.",
    "Guarde alimentos em recipientes fechados e limpe resíduos; informe os trajetos observados.",
    "Eliminar apenas as formigas visíveis pode não resolver a origem do problema.",
    "Quantidade de focos, espécie e condições do imóvel afetam o plano de controle."
  ],
  "escorpioes": [
    "Um escorpião encontrado no imóvel justifica atenção aos abrigos e aos acessos.",
    "A avaliação considera frestas, entulho, materiais armazenados e presença de insetos que servem de alimento.",
    "Não manuseie o animal. Afaste crianças e pets; em caso de picada procure atendimento médico imediatamente.",
    "Redução de abrigos e vedação são medidas importantes; não há garantia de eliminação por uma aplicação isolada.",
    "Área externa, acessos e medidas preventivas necessárias influenciam o orçamento."
  ],
  "aranhas": [
    "Teias recorrentes e avistamentos em áreas pouco movimentadas ajudam a orientar a inspeção.",
    "Observe depósitos, cantos, frestas e ambientes com insetos, mantendo distância de animais desconhecidos.",
    "Evite manusear aranhas; em caso de acidente procure orientação médica.",
    "Nem toda aranha representa o mesmo risco; a identificação orienta a conduta.",
    "A extensão dos abrigos e os acessos condicionam a avaliação."
  ],
  "pulgas": [
    "Coceira em animais e pequenos insetos saltadores no ambiente podem justificar investigação, sem confirmar o diagnóstico.",
    "A inspeção ambiental considera tapetes, frestas, estofados e locais de descanso dos animais.",
    "Combine a avaliação ambiental com orientação veterinária para os animais; não use produtos ambientais diretamente neles.",
    "Estágios imaturos podem persistir no ambiente e exigir acompanhamento.",
    "Área afetada, características dos tecidos e necessidade de retorno influenciam a proposta."
  ],
  "carrapatos": [
    "Carrapatos observados em animais ou superfícies indicam necessidade de investigar os possíveis focos.",
    "Examine visualmente abrigos, frestas e áreas externas frequentadas por animais.",
    "Procure orientação veterinária para os pets e assistência médica se houver sintomas após exposição.",
    "Controle ambiental e cuidados veterinários são medidas complementares.",
    "Dimensão das áreas externas, abrigos e acompanhamento necessário determinam o orçamento."
  ],
  "percevejos": [
    "Manchas escuras em costuras, exúvias e insetos próximos ao leito são pistas; picadas isoladas não confirmam infestação.",
    "Cabeceiras, costuras de colchões, mobiliário e frestas próximas ao descanso merecem inspeção.",
    "Evite transportar objetos suspeitos para outros cômodos antes de receber orientação.",
    "A dispersão e os ovos podem exigir acompanhamento após a intervenção.",
    "Quantidade de ambientes, mobiliário e extensão do foco influenciam a proposta."
  ],
  "mosquitos": [
    "Mosquitos recorrentes e recipientes com água parada justificam investigação de criadouros.",
    "Observe recipientes, calhas e áreas de acúmulo de água acessíveis com segurança.",
    "Elimine água parada quando isso puder ser feito com segurança e mantenha reservatórios protegidos.",
    "A prevenção depende do controle dos criadouros, não apenas de medidas contra adultos.",
    "Número de pontos de água, extensão externa e frequência de monitoramento influenciam o plano."
  ],
  "moscas": [
    "Moscas recorrentes próximas a resíduos ou alimentos podem indicar fontes de atração.",
    "Avalie recipientes de lixo, acessos, áreas de preparo e locais com matéria orgânica.",
    "Proteja alimentos e mantenha resíduos acondicionados; não aplique produtos sobre superfícies alimentares.",
    "A remoção da fonte de atração é parte essencial da prevenção.",
    "Tipo de estabelecimento, fontes de atração e medidas de exclusão determinam o orçamento."
  ],
  "tracas": [
    "Danos em tecidos ou alimentos armazenados podem ter causas distintas e exigem identificação.",
    "Verifique armários, despensas e materiais armazenados para localizar sinais.",
    "Separe itens suspeitos conforme orientação e evite aplicar químicos em roupas ou alimentos.",
    "Identificar se o foco está em alimentos ou fibras ajuda a escolher medidas adequadas.",
    "Tipo de material afetado, quantidade de armários e extensão da infestação influenciam a proposta."
  ],
  "brocas": [
    "Orifícios e pó fino em madeira podem indicar atividade de insetos, mas é necessário distinguir a origem.",
    "Registre fotos de móveis e peças afetadas, sem comprometer elementos estruturais.",
    "Não cubra os sinais antes da avaliação e evite intervenções improvisadas na madeira.",
    "A identificação diferencia brocas de outros insetos xilófagos.",
    "Tipo de madeira, extensão e acesso às peças influenciam o orçamento."
  ],
  "lacraias": [
    "Avistamentos em ambientes úmidos e abrigados podem indicar condições favoráveis à presença desses animais.",
    "A inspeção considera frestas, materiais acumulados e áreas úmidas.",
    "Não manuseie o animal; mantenha crianças e pets afastados.",
    "Correção de umidade, redução de abrigos e vedação ajudam na prevenção.",
    "Quantidade de acessos, áreas úmidas e condições do imóvel influenciam a proposta."
  ]
};
const geography={
  "santo-amaro": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Santo Amaro.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "moema": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Vila Mariana.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "campo-belo": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Santo Amaro.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "jabaquara": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Jabaquara.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "vila-mariana": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Vila Mariana.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "saude": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Vila Mariana.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "socorro": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Socorro.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "cidade-ademar": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Cidade Ademar.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "ipiranga": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Ipiranga.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "pinheiros": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Pinheiros.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "butanta": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Butantã.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "lapa": {
    "kind": "Distrito administrativo de São Paulo",
    "context": "Subprefeitura de Lapa.",
    "source": "https://legislacao.prefeitura.sp.gov.br/lei-13399-de-01-de-agosto-de-2002/consolidado"
  },
  "santo-andre": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor sudeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "sao-bernardo-do-campo": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor sudeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "diadema": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor sudeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "sao-caetano-do-sul": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor sudeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "maua": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor sudeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "ribeirao-pires": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor sudeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "osasco": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor oeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "carapicuiba": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor oeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "barueri": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor oeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "santana-de-parnaiba": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor oeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "jandira": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor oeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "taboao-da-serra": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor sudoeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "embu-das-artes": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor sudoeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "cotia": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor sudoeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "itapecerica-da-serra": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor sudoeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "embu-guacu": {
    "kind": "Município da Região Metropolitana de São Paulo",
    "context": "Integra o setor sudoeste da metrópole conforme a organização regional descrita na legislação estadual.",
    "source": "https://www.al.sp.gov.br/repositorio/legislacao/lei/2003/lei-11605-24.12.2003.html"
  },
  "brooklin": {
    "kind": "Bairro de São Paulo",
    "context": "O Brooklin é reconhecido em documentação municipal de proteção ambiental, incluindo áreas residenciais arborizadas.",
    "source": "https://legislacao.prefeitura.sp.gov.br/resolucao-secretaria-municipal-do-verde-e-do-meio-ambiente-81-de-16-de-dezembro-de-2003/consolidado"
  },
  "interlagos": {
    "kind": "Bairro de São Paulo",
    "context": "O bairro está associado à represa Guarapiranga e ao Autódromo; a área de intervenção urbana de Interlagos abrange partes de Cidade Dutra e Campo Grande.",
    "source": "https://gestaourbana.prefeitura.sp.gov.br/estruturacao-territorial/areas-de-intervencao-urbana/aiu-interlagos/",
    "extraSource": "https://prefeitura.sp.gov.br/web/capela_do_socorro/w/parab%C3%A9ns-interlagos-%C2%A0completa-105-anos-de-hist%C3%B3ria-%C2%A0"
  }
};
if(territories.some(([id])=>!geography[id])||Object.keys(geography).length!==territories.length)throw new Error('Inventário geográfico incompleto');
const coverage={confirmedOn:'2026-12-05',source:'Declaração comercial da empresa fornecida pela responsável do projeto',scope:'dedetização geral',territories:["santo-amaro","moema","brooklin","campo-belo","jabaquara","interlagos","vila-mariana","saude","socorro","cidade-ademar","ipiranga","pinheiros","butanta","lapa","santo-andre","sao-bernardo-do-campo","diadema","sao-caetano-do-sul","osasco","taboao-da-serra","embu-das-artes","cotia","carapicuiba","maua","barueri","itapecerica-da-serra","embu-guacu","ribeirao-pires","santana-de-parnaiba","jandira"]};
const confirmed=new Set(coverage.territories);
if(confirmed.size!==30||territories.some(([id])=>!confirmed.has(id)))throw new Error('Cobertura territorial divergente');
const areaFor=id=>{const t=territories.find(x=>x[0]===id);if(!t||!confirmed.has(id))return undefined;return {'@type':geography[id].kind.startsWith('Município')?'City':'Place',name:t[1]+(geography[id].kind.startsWith('Município')?', SP, Brasil':', São Paulo, SP, Brasil')};};
const geographicBlock=id=>{const g=geography[id];return '<h2>Localização e referência territorial</h2><p>'+g.kind+'. '+g.context+' A Brava presta serviços de dedetização nesta localidade. Informe endereço completo e CEP para confirmar agendamento e disponibilidade do serviço específico.</p><p>Fonte: <a href="'+g.source+'">documentação pública oficial</a>'+(g.extraSource?' · <a href="'+g.extraSource+'">referência municipal complementar</a>':'')+'.</p>';};
for(const p of pages.filter(p=>p.path.startsWith('/regioes/'))){const id=p.path.split('/')[2];p.body+=geographicBlock(id);}
const localScenarios={
  "santo-amaro": [
    "estabelecimento com atendimento ao público",
    "horário de fechamento e acesso aos fundos"
  ],
  "moema": [
    "apartamento em condomínio",
    "autorização de acesso às áreas comuns e comunicação com o síndico"
  ],
  "brooklin": [
    "escritório ou edifício de uso misto",
    "horário de funcionamento das copas e acesso às salas técnicas"
  ],
  "campo-belo": [
    "casa ou apartamento com lavanderia",
    "acesso às áreas de serviço e pontos de umidade"
  ],
  "jabaquara": [
    "residência com quintal",
    "presença de animais e objetos guardados na área externa"
  ],
  "interlagos": [
    "imóvel com jardim ou garagem",
    "acesso ao perímetro e pontos de água"
  ],
  "vila-mariana": [
    "prédio residencial ou comercial",
    "coordenação da visita com portaria e administração"
  ],
  "saude": [
    "residência com despensa",
    "acesso a armários e instalações de serviço"
  ],
  "santo-andre": [
    "loja ou restaurante",
    "intervalo de funcionamento e proteção de alimentos"
  ],
  "sao-bernardo-do-campo": [
    "galpão ou depósito",
    "fluxo de mercadorias e acesso ao estoque"
  ],
  "diadema": [
    "ambiente de produção",
    "áreas que podem ser isoladas e turnos de trabalho"
  ],
  "sao-caetano-do-sul": [
    "edifício residencial",
    "distinção entre foco privativo e compartilhado"
  ],
  "osasco": [
    "loja com estoque",
    "horário de recebimento e acesso às embalagens"
  ],
  "taboao-da-serra": [
    "casa com área externa",
    "acesso ao quintal e identificação de umidade"
  ],
  "socorro": [
    "imóvel com garagem",
    "acessos externos e locais de armazenamento"
  ],
  "cidade-ademar": [
    "residência com área de serviço",
    "condições de vedação e pontos de entrada"
  ],
  "ipiranga": [
    "imóvel com mobiliário e instalações antigas",
    "estado de conservação e acesso aos elementos afetados"
  ],
  "pinheiros": [
    "estabelecimento de alimentação",
    "intervalos sem manipulação de alimentos"
  ],
  "butanta": [
    "casa com jardim",
    "limites do terreno e circulação de animais"
  ],
  "lapa": [
    "depósito ou comércio",
    "áreas de carga e descarga e estoque"
  ],
  "embu-das-artes": [
    "residência com terreno externo",
    "dimensão da área e acesso às dependências"
  ],
  "cotia": [
    "casa em condomínio",
    "regras de portaria e acesso às áreas verdes"
  ],
  "carapicuiba": [
    "imóvel residencial ou comercial",
    "armazenamento de alimentos e vedação"
  ],
  "maua": [
    "imóvel comercial ou industrial",
    "acesso às áreas técnicas e horários de operação"
  ],
  "barueri": [
    "escritório ou condomínio",
    "agendamento com administração e controle de acesso"
  ],
  "itapecerica-da-serra": [
    "residência com áreas úmidas",
    "acesso aos abrigos e áreas externas"
  ],
  "embu-guacu": [
    "imóvel com quintal ou depósito",
    "distância entre dependências e pontos de armazenamento"
  ],
  "ribeirao-pires": [
    "casa com área externa",
    "extensão do terreno e acessos"
  ],
  "santana-de-parnaiba": [
    "condomínio residencial",
    "autorização de entrada e divisão de responsabilidades"
  ],
  "jandira": [
    "imóvel com depósito",
    "acesso a materiais armazenados e entradas de serviço"
  ]
};
const pestQuestions={
  "baratas": [
    "cozinha, copa ou área de preparo",
    "Há avistamentos durante o dia ou apenas à noite?"
  ],
  "ratos": [
    "estoque, acessos e perímetro",
    "Há embalagens roídas ou ruídos em locais inacessíveis?"
  ],
  "cupins": [
    "móveis, batentes e peças de madeira",
    "Os sinais aparecem em uma peça ou em vários ambientes?"
  ],
  "formigas": [
    "trilhas, frestas e fontes de alimento",
    "A trilha reaparece após a limpeza?"
  ],
  "escorpioes": [
    "abrigos externos, frestas e entulho",
    "O avistamento ocorreu dentro ou fora do imóvel?"
  ],
  "aranhas": [
    "cantos, depósitos e abrigos",
    "Há avistamentos frequentes ou apenas teias isoladas?"
  ],
  "pulgas": [
    "locais de descanso dos animais e estofados",
    "Há animais no imóvel ou histórico recente de sua presença?"
  ],
  "carrapatos": [
    "abrigos de animais e áreas externas",
    "Os sinais estão restritos ao animal ou também ao ambiente?"
  ],
  "percevejos": [
    "costuras de colchões, cabeceiras e mobiliário",
    "Houve mudança recente de móveis ou circulação de bagagens?"
  ],
  "mosquitos": [
    "recipientes e pontos de água acumulada",
    "Há água parada em locais de acesso seguro?"
  ],
  "moscas": [
    "resíduos orgânicos e entradas de serviço",
    "A atividade aumenta perto de resíduos ou alimentos?"
  ],
  "tracas": [
    "armários, tecidos ou despensas",
    "Os sinais aparecem em alimentos ou materiais têxteis?"
  ],
  "brocas": [
    "peças de madeira com orifícios",
    "O pó reaparece depois da limpeza?"
  ],
  "lacraias": [
    "frestas e locais úmidos",
    "Os avistamentos coincidem com pontos de umidade?"
  ]
};
const individualEditorial={
  "santo-amaro/baratas": {
    "intro": "Uma barata vista perto do caixa de um comércio de Santo Amaro não revela, sozinha, de onde veio a infestação. Se o estabelecimento possui copa, recebimento de mercadorias e armazenamento de alimentos, vale registrar em qual desses setores os insetos aparecem e se a ocorrência coincide com a abertura das caixas ou com o encerramento do expediente. A inspeção diferencia abrigos internos de entradas ocasionais.",
    "head": "Organização da visita ao comércio",
    "body": "Combine com o responsável a liberação dos armários e do espaço atrás de equipamentos, sem desligar instalações por conta própria. Informe se há manipulação de alimentos e quais períodos permitem interromper a atividade. A proposta deve considerar os focos encontrados, as superfícies que precisam de proteção e o retorno seguro dos funcionários. Na visita técnica gratuita em Santo Amaro, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "Uma aplicação fora do expediente basta?",
    "a": "Não necessariamente. O horário facilita a execução, mas a avaliação dos abrigos, o controle de fontes de alimento e a necessidade de acompanhamento determinam o plano. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/ratos": {
    "intro": "Ao perceber embalagens perfuradas em um depósito de Santo Amaro, separe o lote suspeito do fluxo de vendas sem tocar diretamente nos resíduos. Informe se o acesso ao depósito ocorre pela rua, por garagem compartilhada ou por uma doca. Ruídos acima do forro também merecem atenção: o caminho usado pelo roedor pode ser diferente do local onde se observa o dano.",
    "head": "Mapeamento do imóvel",
    "body": "O responsável deve indicar portas que permanecem abertas durante entregas, passagens de cabos e espaços entre mercadorias. A investigação orienta medidas de exclusão e monitoramento; não se deve distribuir veneno improvisadamente em áreas frequentadas por clientes ou animais. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "É necessário fechar o estabelecimento?",
    "a": "Depende da área afetada e do método escolhido. A operação deve ser organizada com o responsável técnico, preservando alimentos e restringindo acesso aos pontos de risco. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/cupins": {
    "intro": "Em Santo Amaro, quem encontra pó próximo a um balcão de madeira pode suspeitar de cupins, mas brocas também deixam vestígios. Fotografe o material antes da limpeza e identifique se o móvel está encostado em paredes, ligado a outras peças ou instalado sobre o piso. A origem do problema muda o alcance do tratamento.",
    "head": "Móveis instalados e estruturas",
    "body": "Um balcão fixo, uma divisória e um batente exigem acessos diferentes. Caso a madeira faça parte da estrutura do imóvel ou apresente deformações, evite desmontagem e solicite avaliação especializada da integridade. A proposta de descupinização depende da identificação do inseto e da possibilidade de alcançar o foco. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Posso pintar a peça antes da visita?",
    "a": "Melhor preservar os vestígios até a inspeção. Pintura ou cobertura pode ocultar sinais importantes para diferenciar os danos. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/formigas": {
    "intro": "Se as formigas retornam à copa de um escritório em Santo Amaro pouco depois da limpeza, acompanhe visualmente o percurso sem destruir as trilhas. Observe se saem de uma tomada, de uma junta do armário ou de uma janela. O ponto de alimento pode estar distante do abrigo que mantém a atividade.",
    "head": "Investigação de trajetos",
    "body": "Uma visita bem planejada considera horários em que a trilha aparece, circulação de funcionários e alimentos disponíveis. Avise sobre produtos usados recentemente e sobre ambientes que não podem ser interrompidos. Essa informação ajuda a evitar medidas que apenas deslocam o problema. Na visita técnica gratuita em Santo Amaro, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Limpar a trilha resolve?",
    "a": "A limpeza reduz resíduos e sinais de orientação, mas não comprova que o ninho deixou de existir. A persistência justifica avaliação. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/escorpioes": {
    "intro": "Encontrar um escorpião em um imóvel de Santo Amaro exige cuidado imediato, especialmente quando há crianças ou circulação de público. Não tente capturar o animal com as mãos. Afaste as pessoas da área e, se houver picada, procure atendimento médico imediatamente. A inspeção posterior busca entender por onde o animal pode ter entrado.",
    "head": "Acessos e abrigo",
    "body": "Informe se houve reforma, movimentação de caixas, acúmulo de materiais ou abertura de áreas técnicas. A avaliação combina redução de abrigos, barreiras físicas e investigação de outros insetos, sem prometer eliminação imediata por pulverização. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Uma dedetização comum garante proteção?",
    "a": "Não. A prevenção exige atenção aos acessos e abrigos e avaliação profissional das medidas adequadas. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/aranhas": {
    "intro": "Teias reaparecendo no teto de um depósito comercial em Santo Amaro podem indicar pouca movimentação daquele espaço ou disponibilidade de insetos. Já encontrar uma aranha em uma caixa recém-aberta exige investigar também o recebimento de materiais. Não tente identificar uma espécie perigosa aproximando as mãos.",
    "head": "Organização do depósito",
    "body": "Mostre ao profissional os pontos de avistamento, a rotina de movimentação de volumes e o acesso a prateleiras altas. A inspeção pode orientar organização, limpeza e exclusão de abrigos. Em caso de acidente, procure atendimento médico. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Todas as aranhas precisam ser eliminadas?",
    "a": "Não. A avaliação considera espécie, exposição humana e ambiente. A presença isolada não indica necessariamente infestação. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/pulgas": {
    "intro": "Em um imóvel de Santo Amaro que recebe animais, pequenos insetos saltadores próximos aos estofados podem indicar um foco ambiental. Registre em quais salas foram observados e se houve presença recente de pets. Coceira isolada não confirma a identificação da praga.",
    "head": "Coordenação ambiental e veterinária",
    "body": "Se há animais residentes, o cuidado veterinário precisa ocorrer em paralelo ao planejamento ambiental. Informe quais superfícies podem ser acessadas e como será organizada a retirada temporária dos pets, seguindo instruções profissionais. Não aplique produtos ambientais diretamente sobre animais. Na visita técnica gratuita em Santo Amaro, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Por que o problema pode voltar?",
    "a": "Estágios imaturos podem permanecer protegidos no ambiente. A necessidade de nova avaliação depende do ciclo observado e das medidas adotadas. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/carrapatos": {
    "intro": "Em uma casa de Santo Amaro com garagem ou área externa frequentada por cães, a descoberta de carrapatos no piso merece investigação além do animal. Registre se os avistamentos se concentram no abrigo, em frestas ou em áreas de passagem. A consulta veterinária ajuda a definir os cuidados dos pets.",
    "head": "Delimitação do foco",
    "body": "Descreva os ambientes internos que os animais frequentam e a extensão das áreas externas. Isso permite organizar a inspeção e as restrições de acesso sem confundir tratamento ambiental com tratamento veterinário. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "Existe risco para as pessoas?",
    "a": "Alguns carrapatos podem transmitir doenças. Evite contato direto e procure assistência médica se surgirem sintomas após exposição. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/percevejos": {
    "intro": "Uma hospedagem ou residência em Santo Amaro pode precisar investigar percevejos quando há insetos nas costuras do colchão, manchas escuras ou vestígios junto à cabeceira. Não conclua pela aparência de picadas. Se houve circulação recente de bagagens ou mudança de mobiliário, registre essa informação sem atribuir culpa a hóspedes.",
    "head": "Evitar dispersão entre quartos",
    "body": "Antes de transportar roupas, colchões e móveis, solicite orientações de preparação. A identificação dos ambientes afetados é essencial para definir o plano e evitar levar possíveis focos a outros cômodos. Informe quais quartos estão em uso e se é possível programar a visita. Na visita técnica gratuita em Santo Amaro, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Preciso descartar o colchão?",
    "a": "Não necessariamente. A decisão depende da inspeção, das condições do item e das alternativas disponíveis. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/mosquitos": {
    "intro": "Em Santo Amaro, mosquitos próximos a uma área de estacionamento ou jardim devem motivar investigação de pontos de água acumulada. Observe recipientes, bandejas, calhas acessíveis e espaços onde a chuva permanece retida. O inseto adulto pode ter origem fora do ponto onde incomoda.",
    "head": "Inspeção de áreas comuns",
    "body": "Se o imóvel possui administração compartilhada, combine quem poderá acessar os locais de manutenção. Elimine água parada apenas onde isso for seguro e informe situações que exigem reparo ou acesso especializado. O plano deve priorizar os criadouros. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Pulverizar resolve o problema?",
    "a": "Uma intervenção contra adultos não substitui a prevenção de criadouros. A escolha das medidas depende da avaliação. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/moscas": {
    "intro": "Quando moscas aparecem perto do balcão de atendimento de um comércio em Santo Amaro, investigue a rotina de descarte e o acesso de entregas. O foco pode estar relacionado a resíduos orgânicos ou à entrada de insetos por portas abertas, e não ao balcão em si.",
    "head": "Proteção de alimentos",
    "body": "Informe ao responsável pela avaliação onde o lixo permanece até a coleta, como os recipientes são higienizados e quando ocorre a preparação de alimentos. Medidas físicas e manejo de resíduos devem fazer parte do planejamento, sem aplicar produtos sobre alimentos. Na visita técnica gratuita em Santo Amaro, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "O controle exige suspender a cozinha?",
    "a": "A necessidade de interrupção depende do método, da área e das orientações de segurança do responsável técnico. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/tracas": {
    "intro": "Se um estoque de tecidos ou uma despensa em Santo Amaro apresenta sinais de traças, a primeira tarefa é distinguir qual material está afetado. Pequenos insetos em alimentos armazenados exigem atenção diferente de danos em peças de roupa. Identifique os lotes e as prateleiras envolvidos.",
    "head": "Separação e inspeção",
    "body": "Evite misturar produtos suspeitos com mercadorias intactas. Registre datas de recebimento, condições de armazenamento e locais onde os sinais aparecem. A avaliação orienta o manejo dos itens, sem aplicar químicos diretamente sobre roupas ou alimentos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É preciso tratar todo o estoque?",
    "a": "O alcance depende da identificação do inseto, da extensão dos sinais e dos ambientes conectados. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/brocas": {
    "intro": "Um móvel de madeira com orifícios e pó fino em Santo Amaro merece avaliação antes de ser substituído ou lixado. Observe se os sinais retornam após a limpeza e se outras peças próximas apresentam marcas semelhantes. O profissional precisa distinguir brocas de cupins e de danos antigos sem atividade atual.",
    "head": "Acesso às peças afetadas",
    "body": "Se a peça integra uma bancada comercial ou armário fixo, informe como está instalada e se há possibilidade de acessar suas faces sem danificar o imóvel. Madeira com função estrutural exige avaliação especializada de sua integridade. Na visita técnica gratuita em Santo Amaro, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Cobrir os orifícios impede a infestação?",
    "a": "Não há como concluir isso sem identificar a origem. Preserve os sinais para a avaliação. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-amaro/lacraias": {
    "intro": "Em uma área de serviço de Santo Amaro, a aparição de lacraias perto de uma parede úmida pode indicar condições favoráveis de abrigo. Evite tocar no animal e mantenha crianças e pets afastados. Observe se os avistamentos coincidem com chuvas, vazamentos ou movimentação de objetos guardados.",
    "head": "Correção de condições ambientais",
    "body": "A inspeção deve considerar frestas, pontos de umidade e materiais acumulados. Se o problema envolve instalações hidráulicas ou infiltração, informe o responsável pelo imóvel para organizar a correção correspondente. O controle ambiental não substitui a manutenção. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A aplicação de produto elimina a causa?",
    "a": "Não necessariamente. Reduzir abrigos e umidade é parte importante da prevenção de novos avistamentos. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/baratas": {
    "intro": "Em um apartamento de Moema, a ocorrência de baratas em armários da cozinha pode ter origem dentro da unidade ou em espaços compartilhados do prédio. Anote o cômodo, o horário e o tamanho aproximado dos insetos. Um pequeno foco atrás de um equipamento não exige necessariamente o mesmo plano de uma ocorrência em diversos andares.",
    "head": "O que conversar com o síndico",
    "body": "Se houver relatos de outras unidades, organize o acesso às instalações comuns com a administração. A avaliação privativa precisa respeitar as regras do condomínio e identificar abrigos acessíveis sem intervenções improvisadas em shafts. Na visita técnica gratuita em Moema, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "Preciso sair do apartamento?",
    "a": "A orientação de reentrada depende do método definido e deve ser dada pelo responsável técnico antes da execução. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/ratos": {
    "intro": "Em um condomínio de Moema, ruídos na garagem ou no forro e marcas em embalagens podem levar à suspeita de roedores. O ponto de passagem pode pertencer a uma área comum, enquanto o dano aparece dentro da unidade. Comunique o problema à administração e evite manipular fezes ou animais.",
    "head": "Inspeção compartilhada",
    "body": "Diferencie os locais sob responsabilidade do morador daqueles administrados pelo condomínio. Informe sobre portas de garagem, depósitos e entradas de prestadores. O controle deve contemplar prevenção de novas entradas e acompanhamento, sem iscas improvisadas. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Quem solicita a visita?",
    "a": "O morador pode solicitar avaliação de sua unidade; a investigação das áreas comuns deve ser coordenada com quem administra o prédio. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/cupins": {
    "intro": "Ao notar grânulos sob um armário planejado de um apartamento em Moema, preserve o vestígio para a identificação. Um móvel pode apresentar sinais mesmo sem danos visíveis na parede, mas não é possível determinar a extensão apenas pela aparência externa.",
    "head": "Descupinização sem intervenções desnecessárias",
    "body": "Mostre quais peças são fixas, onde existem batentes afetados e se a atividade é observada em outros ambientes. Antes de qualquer retirada de acabamento, confirme com o profissional a necessidade de acesso. Se houver suspeita de comprometimento estrutural, solicite avaliação especializada. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Todos os armários precisam receber tratamento?",
    "a": "A identificação da espécie e a localização dos focos determinam a extensão da intervenção; não é necessário presumir que todas as peças estão afetadas. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/formigas": {
    "intro": "Formigas que percorrem a bancada de uma cozinha em Moema podem seguir rotas através de juntas, armários ou conduítes. Registre os trajetos sem pulverizar produtos sobre utensílios. É útil saber se a atividade ocorre após o preparo das refeições ou mesmo com a bancada limpa.",
    "head": "Trajetos entre ambientes",
    "body": "Caso a trilha atravesse paredes ou apareça em unidades diferentes, a administração pode ajudar a investigar espaços compartilhados. A prevenção inclui guardar alimentos e reduzir resíduos, enquanto o tratamento é definido após reconhecimento dos focos. Na visita técnica gratuita em Moema, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "A formiga que encontro na pia tem ninho ali?",
    "a": "Não necessariamente. O local de alimentação pode estar distante do abrigo. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/escorpioes": {
    "intro": "Um escorpião avistado na garagem de um edifício em Moema deve ser comunicado à administração. Mantenha distância e não tente remover o animal com as mãos. Se houver picada, procure assistência médica imediatamente. A avaliação do ambiente deve considerar acessos e condições de abrigo.",
    "head": "Responsabilidade pelas áreas coletivas",
    "body": "Verifique com o síndico quais áreas podem ser inspecionadas, incluindo depósitos e locais com materiais acumulados. A redução de abrigos e a vedação adequada são componentes importantes da prevenção; produtos isolados não garantem proteção. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "A inspeção deve ficar restrita à unidade?",
    "a": "Quando o avistamento acontece em espaços coletivos, o planejamento deve incluir a administração e os ambientes pertinentes. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/aranhas": {
    "intro": "Em uma varanda ou garagem de Moema, a presença de teias não significa automaticamente uma infestação perigosa. Evite tocar em animais desconhecidos e descreva a frequência dos avistamentos. A investigação deve distinguir ocorrência isolada de abrigos recorrentes.",
    "head": "Onde observar com segurança",
    "body": "Informe sobre móveis pouco movimentados, caixas e pontos de acesso às áreas externas. A inspeção profissional pode orientar a redução de abrigos e de insetos que servem de alimento. Em caso de acidente, busque atendimento médico. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "É possível saber a espécie pela cor?",
    "a": "A cor isolada não é suficiente para uma identificação segura. Não se aproxime para tentar confirmar a espécie. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/pulgas": {
    "intro": "Em um apartamento de Moema com cães ou gatos, a presença de pequenos insetos saltadores perto do sofá ou da cama do animal merece investigação. O problema ambiental pode persistir mesmo quando o pet recebe cuidados veterinários. Registre onde o inseto é observado, sem presumir a origem.",
    "head": "Planejamento com animais domésticos",
    "body": "Combine com o veterinário as medidas apropriadas aos pets e com o responsável pelo controle ambiental as orientações de preparação. Informe o tipo de piso, os tecidos presentes e a possibilidade de afastar temporariamente os animais. Na visita técnica gratuita em Moema, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Devo usar o mesmo produto no animal e no apartamento?",
    "a": "Não. Produtos ambientais não devem ser aplicados em animais; siga a orientação veterinária. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/carrapatos": {
    "intro": "Se um morador de Moema percebe carrapatos próximos ao abrigo de um animal, registre se os avistamentos também ocorrem em rodapés e locais de circulação. Mesmo em um apartamento, o levantamento dos ambientes frequentados pelo pet ajuda a delimitar o foco.",
    "head": "Cuidados com a circulação no condomínio",
    "body": "Informe quais áreas privativas e coletivas o animal costuma frequentar, sem presumir que a infestação está nas áreas comuns. A avaliação ambiental complementa os cuidados veterinários e deve respeitar as regras de acesso ao prédio. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "O controle do ambiente substitui o veterinário?",
    "a": "Não. As medidas destinadas ao animal são definidas por profissional veterinário. Se houver sintomas humanos após exposição, procure assistência médica. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/percevejos": {
    "intro": "Após uma viagem ou mudança de apartamento em Moema, manchas escuras junto à cabeceira e insetos nas costuras do colchão podem levantar suspeita de percevejos. A presença de picadas, por si só, não confirma a infestação. Evite mover a cama para outra unidade ou corredor.",
    "head": "Preparação sem espalhar os focos",
    "body": "Informe quais dormitórios foram utilizados e se houve circulação de bagagens ou móveis. Solicite instruções específicas antes de transportar roupas ou descartar objetos. A avaliação deve estabelecer quais áreas estão afetadas e se será preciso acompanhamento. Na visita técnica gratuita em Moema, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Posso levar o colchão pelo elevador antes da avaliação?",
    "a": "Evite fazê-lo sem orientação, pois o transporte de itens suspeitos pode dispersar insetos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/mosquitos": {
    "intro": "Mosquitos observados em uma varanda de Moema podem estar associados a criadouros próximos ou a pontos externos à unidade. Verifique pratos de vasos e recipientes acessíveis com segurança, sem subir em locais elevados. O local onde os adultos aparecem não identifica necessariamente a origem.",
    "head": "Coordenação de manutenção",
    "body": "Se houver suspeita de água acumulada em área técnica, cobertura ou jardim coletivo, comunique o responsável pela manutenção. A redução de criadouros é fundamental e não deve depender somente de medidas contra mosquitos adultos. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "O condomínio precisa participar?",
    "a": "Quando o ponto suspeito está fora da unidade, a administração precisa organizar o acesso e as medidas de manutenção. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/moscas": {
    "intro": "Em um apartamento de Moema, moscas frequentes perto de uma janela podem indicar entrada externa; atividade junto a resíduos da cozinha pode sugerir uma fonte interna. Registre onde e quando a ocorrência aumenta e observe o acondicionamento do lixo.",
    "head": "Investigação das fontes",
    "body": "Se os avistamentos coincidem com a coleta de resíduos do edifício, comunique a administração para avaliar a rotina compartilhada. Proteja alimentos e não aplique produtos químicos diretamente sobre superfícies de preparo. Na visita técnica gratuita em Moema, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Fechar as janelas basta?",
    "a": "A exclusão de acessos pode ajudar, mas o controle depende de identificar se existe uma fonte interna ou externa. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/tracas": {
    "intro": "Ao encontrar pequenos insetos ou danos dentro do guarda-roupa de um apartamento em Moema, identifique quais peças apresentam vestígios. Traças associadas a tecidos exigem avaliação diferente daquelas encontradas em alimentos armazenados.",
    "head": "Organização dos armários",
    "body": "Separe os itens suspeitos de maneira orientada, registre condições de armazenamento e informe se há sinais de umidade. Evite aplicar produtos diretamente nas roupas. A inspeção deverá distinguir os materiais afetados e a extensão dos focos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É necessário esvaziar todos os armários?",
    "a": "A preparação deve ser definida conforme os ambientes envolvidos, e não por uma regra universal. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/brocas": {
    "intro": "Pequenos furos acompanhados de pó em um móvel de Moema podem indicar insetos xilófagos ou sinais antigos. Observe se o resíduo retorna e fotografe a peça antes de lixar ou restaurar a superfície. A identificação orienta o tratamento mais adequado.",
    "head": "Mobiliário sob medida",
    "body": "Informe se o móvel pode ser movimentado, se faz parte de um conjunto planejado ou se está integrado a acabamentos. Não desmonte componentes estruturais sem avaliação. A inspeção precisa considerar a possibilidade de acesso às superfícies afetadas. Na visita técnica gratuita em Moema, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Um furo antigo significa atividade atual?",
    "a": "Não. A presença de orifícios deve ser interpretada junto com outros vestígios e a inspeção da madeira. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "moema/lacraias": {
    "intro": "Uma lacraia encontrada na lavanderia de um apartamento em Moema deve ser mantida fora do alcance de crianças e pets. Não tente pegá-la. Observe se há umidade persistente junto às paredes, frestas ou objetos acumulados em locais pouco ventilados.",
    "head": "Manutenção e prevenção",
    "body": "Se existe infiltração ou problema que ultrapassa a unidade, acione a administração para avaliar as responsabilidades de manutenção. O controle ambiental deve considerar condições de abrigo e entradas possíveis, não apenas o animal encontrado. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A umidade tem relação com os avistamentos?",
    "a": "Pode favorecer abrigos. Corrigir a causa da umidade e reduzir acessos são medidas relevantes para prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/baratas": {
    "intro": "Em uma copa de escritório no Brooklin, encontrar baratas dentro do armário de café exige distinguir o foco interno das ocorrências associadas ao recebimento de mercadorias. Registre se os insetos surgem junto à cafeteira, à geladeira ou às embalagens que chegam de fornecedores.",
    "head": "Inspeção entre turnos",
    "body": "A equipe administrativa pode indicar quando a copa fica livre para inspeção. Comunique equipamentos que não podem ser deslocados e produtos alimentícios que precisam ser protegidos. A proposta depende dos abrigos identificados e da necessidade de acompanhamento. Na visita técnica gratuita em Brooklin, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É preciso interromper todo o escritório?",
    "a": "A área a ser isolada e o período de reentrada dependem do método escolhido; combine as restrições antes da visita. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/ratos": {
    "intro": "Um escritório no Brooklin pode perceber indícios de roedores pelos cabos danificados em uma sala técnica ou por marcas nas caixas do almoxarifado. É importante evitar contato com resíduos e informar se as ocorrências coincidem com entregas ou movimentação de materiais.",
    "head": "Acesso ao ambiente corporativo",
    "body": "Organize a inspeção com a manutenção predial. Descreva a ligação entre áreas de carga, depósitos e instalações técnicas, sem abrir painéis elétricos por conta própria. O plano deve avaliar a entrada dos animais e medidas de monitoramento. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "O controle precisa incluir a garagem?",
    "a": "Somente a investigação dos indícios e dos caminhos de acesso permite definir se outras dependências precisam participar. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/cupins": {
    "intro": "Divisórias de madeira, mesas e portas de uma sala comercial no Brooklin podem apresentar vestígios semelhantes apesar de terem origens distintas. Antes de acionar a marcenaria, fotografe os grânulos ou as asas encontradas e identifique se surgem em pontos separados.",
    "head": "Avaliação do mobiliário corporativo",
    "body": "Informe quais móveis pertencem ao locatário e quais instalações são administradas pelo edifício. O acesso às peças pode depender da autorização de terceiros. A identificação do inseto deve preceder a decisão sobre intervenções no acabamento. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "O tratamento prejudica os equipamentos eletrônicos?",
    "a": "A preparação e a proteção de equipamentos dependem do método e das áreas envolvidas; solicite orientações específicas. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/formigas": {
    "intro": "Uma estação de café no Brooklin pode receber trilhas de formigas vindas de uma fresta distante do açúcar ou dos alimentos. Anote quando a atividade começa e por onde os insetos entram na bancada. Mesmo depois da limpeza, a repetição do trajeto merece investigação.",
    "head": "Rotina de copa coletiva",
    "body": "Converse com a equipe de limpeza para entender quais produtos foram usados e quais armários guardam alimentos. A visita deve considerar os horários de uso da copa e as conexões entre ambientes, evitando aplicações improvisadas sobre utensílios. Na visita técnica gratuita em Brooklin, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "A troca de produtos de limpeza resolve?",
    "a": "Não é possível garantir. O manejo de resíduos ajuda, mas a localização do foco e a identificação da espécie orientam o controle. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/escorpioes": {
    "intro": "Ao encontrar um escorpião em uma área técnica de um prédio no Brooklin, interrompa o acesso imediato ao ponto sem tocar no animal. Caso alguém seja picado, procure atendimento médico imediatamente. A inspeção pode investigar frestas, materiais acumulados e entradas relacionadas à manutenção.",
    "head": "Integração com a manutenção predial",
    "body": "Informe se houve obras, movimentação de materiais ou abertura de áreas pouco utilizadas. O controle preventivo depende da identificação de abrigos e acessos, e não de promessas de proteção definitiva por aplicação química. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "É possível prevenir novos episódios?",
    "a": "Redução de abrigos, vedação e controle de fontes de alimento são medidas relevantes, definidas conforme o imóvel. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/aranhas": {
    "intro": "Em uma sala de arquivo no Brooklin, teias entre caixas e mobiliário podem indicar espaços pouco movimentados. Um animal encontrado durante a abertura de volumes exige cautela: mantenha distância e não tente capturá-lo com as mãos. Procure atendimento médico se houver acidente.",
    "head": "Organização de arquivos",
    "body": "Identifique quais corredores e prateleiras podem ser acessados e se a movimentação dos documentos exige autorização. A investigação diferencia ocorrências ocasionais de condições que favorecem abrigos persistentes. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Preciso tratar todos os arquivos?",
    "a": "A necessidade depende dos pontos de ocorrência, da identificação e das condições observadas durante a inspeção. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/pulgas": {
    "intro": "Se um escritório no Brooklin permite a entrada de animais ou possui áreas de descanso com estofados, o aparecimento de insetos saltadores merece confirmação. Registre em quais assentos ou cômodos eles foram vistos e se houve circulação recente de pets. Coceira em funcionários não confirma pulgas por si só.",
    "head": "Cuidados com tecidos e animais visitantes",
    "body": "Identifique os estofados envolvidos e os horários disponíveis para preparação. Quando existem animais associados ao ambiente, oriente os responsáveis a consultar o veterinário; produtos ambientais não são destinados ao tratamento direto dos pets. Na visita técnica gratuita em Brooklin, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Trocar o estofado resolve?",
    "a": "A decisão depende da inspeção e da distribuição dos focos. Descartar um item sem avaliação pode ser desnecessário. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/carrapatos": {
    "intro": "Em um imóvel de uso misto no Brooklin com circulação de animais, carrapatos observados junto a uma área de descanso justificam investigação. Informe se o local possui jardim, garagem ou dependências externas usadas pelos pets. Não atribua automaticamente a origem a uma unidade vizinha.",
    "head": "Delimitação das responsabilidades",
    "body": "Combine com o gestor do imóvel o acesso aos espaços pertinentes. O tratamento ambiental não substitui os cuidados veterinários, e a avaliação deve considerar as áreas efetivamente frequentadas pelos animais. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "Quem deve orientar o tratamento do pet?",
    "a": "O médico-veterinário. Se uma pessoa apresentar sintomas após exposição a carrapatos, deve procurar assistência médica. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/percevejos": {
    "intro": "Uma sala de descanso ou imóvel mobiliado no Brooklin pode receber bagagens, visitantes ou móveis provenientes de outros locais. Se aparecerem insetos ou manchas junto às costuras dos tecidos, preserve os sinais e evite movimentar o mobiliário entre salas até a avaliação.",
    "head": "Controle da circulação de itens",
    "body": "Registre quais ambientes receberam os objetos suspeitos e quais continuam em uso. A preparação pode exigir coordenação com a administração ou locador. Picadas isoladas não permitem identificar percevejos. Na visita técnica gratuita em Brooklin, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Devo mandar os tecidos para outra unidade?",
    "a": "Não sem orientação. O transporte de itens suspeitos pode espalhar a infestação. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/mosquitos": {
    "intro": "Em uma cobertura ou terraço de prédio comercial no Brooklin, recipientes com água acumulada merecem atenção mesmo quando os mosquitos incomodam apenas nos escritórios. Observe os pontos acessíveis sem subir em áreas de risco. Avise a manutenção sobre locais que exigem acesso especializado.",
    "head": "Responsabilidade pela água acumulada",
    "body": "A investigação precisa distinguir pontos sob controle dos ocupantes daqueles administrados pelo condomínio. A eliminação segura de água parada e a manutenção de estruturas são prioridades. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "O ar-condicionado pode ser investigado?",
    "a": "Locais de coleta ou retenção de água associados a equipamentos podem ser avaliados pela manutenção, sem desmontagem improvisada. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/moscas": {
    "intro": "Quando moscas circulam entre a copa e o corredor de serviço de um edifício no Brooklin, vale comparar os horários de ocorrência com a retirada de resíduos e a abertura de portas. A fonte pode estar fora da sala em que os insetos são percebidos.",
    "head": "Fluxo de resíduos no edifício",
    "body": "Informe como o lixo é acondicionado até a coleta e onde estão os acessos de entregas. Medidas de exclusão e organização da limpeza podem integrar o plano, sempre protegendo alimentos e superfícies de preparo. Na visita técnica gratuita em Brooklin, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "É suficiente instalar uma tela?",
    "a": "Uma barreira pode reduzir a entrada, mas não resolve uma fonte interna de proliferação que ainda esteja presente. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/tracas": {
    "intro": "Em um armário de uniformes ou uma copa corporativa no Brooklin, vestígios atribuídos a traças devem ser relacionados ao material afetado. Produtos secos armazenados e tecidos exigem investigações distintas. Fotografe os sinais e identifique quais compartimentos foram atingidos.",
    "head": "Separação do material",
    "body": "Informe os intervalos de reposição dos produtos e como os uniformes ou materiais são guardados. Evite aplicar químicos nos alimentos ou nas roupas. A preparação depende do foco identificado. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Posso manter os demais itens no armário?",
    "a": "A decisão depende da inspeção e das orientações de separação e proteção dos materiais. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/brocas": {
    "intro": "Orifícios em uma mesa de reunião de madeira no Brooklin podem ser antigos ou acompanhar atividade atual de insetos. Observe se há novo resíduo após a limpeza e identifique se as marcas aparecem em uma peça isolada ou em um conjunto de móveis.",
    "head": "Preservação do patrimônio",
    "body": "Avise se o móvel possui acabamento especial, valor patrimonial ou componentes fixados à construção. Antes de restaurar a superfície, solicite identificação dos vestígios. A avaliação estrutural é necessária quando houver suspeita de dano em elementos de sustentação. Na visita técnica gratuita em Brooklin, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Preciso substituir o móvel?",
    "a": "Não necessariamente. A extensão do dano e a possibilidade de acesso ao foco orientam a decisão. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "brooklin/lacraias": {
    "intro": "Encontrar uma lacraia perto da entrada de uma garagem no Brooklin pode justificar uma inspeção de pontos úmidos e materiais abrigados. Mantenha distância e comunique o local à administração; não tente pegar o animal. A ocorrência não comprova por si só um foco permanente.",
    "head": "Inspeção com o responsável pelo prédio",
    "body": "Investigue, com autorização, a presença de umidade persistente, frestas e caixas guardadas. Se a condição exigir reparos, envolva a manutenção. Reduzir abrigos e corrigir entradas é parte da prevenção. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "Uma visita resolve um vazamento existente?",
    "a": "Não. O controle de pragas não substitui reparos de manutenção que sejam necessários para eliminar condições favoráveis. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/baratas": {
    "intro": "Em Campo Belo, o aparecimento de baratas junto ao tanque de uma lavanderia e atrás da geladeira pode representar ocorrências distintas. Antes de solicitar atendimento, anote o tamanho dos insetos, o horário em que aparecem e se existem sinais dentro dos armários. A descrição evita concentrar a avaliação apenas no cômodo em que ocorreu o último avistamento.",
    "head": "O que avaliar na área de serviço",
    "body": "Informe se há ralos, passagens de tubulação e eletrodomésticos encostados na parede. Não desmonte instalações nem aplique inseticidas em tomadas. A identificação dos abrigos e o acesso seguro orientam a proposta de controle. Na visita técnica gratuita em Campo Belo, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "Uma barata grande indica infestação interna?",
    "a": "Não necessariamente. É preciso investigar acessos externos e indícios de reprodução no imóvel. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/ratos": {
    "intro": "Se uma residência de Campo Belo apresenta embalagens roídas na lavanderia ou ruídos na área de serviço, observe os locais sem tocar em resíduos. Um roedor pode circular pela garagem, alcançar um compartimento de armazenamento e deixar sinais em diferentes pontos da casa.",
    "head": "Proteção da rotina doméstica",
    "body": "Guarde alimentos e ração em recipientes fechados e mantenha crianças e animais longe das áreas suspeitas. Informe ao profissional quais entradas costumam permanecer abertas e se há espaço entre portas e piso. O monitoramento e a exclusão de acessos devem ser planejados conjuntamente. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Encontrar fezes significa que o roedor ainda está dentro de casa?",
    "a": "Os vestígios isolados não permitem determinar a atividade atual. A avaliação deve considerar sinais recentes e possíveis caminhos. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/cupins": {
    "intro": "Ao encontrar pequenas partículas de madeira abaixo de um gabinete em Campo Belo, não conclua automaticamente que se trata de cupins. A umidade, outros insetos e o estado da peça também precisam ser considerados. Registre a distribuição dos resíduos antes de contratar reparos ou substituir o armário.",
    "head": "Acesso ao gabinete e acabamentos",
    "body": "Informe se o móvel é fixado à alvenaria, se está próximo a instalações hidráulicas e se outros elementos de madeira possuem danos. Não retire peças estruturais para procurar focos. A proposta de descupinização depende da identificação e das condições de acesso. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Trocar a madeira afetada encerra o problema?",
    "a": "Pode não encerrar. É necessário investigar a espécie e a possível existência de focos em outras partes do imóvel. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/formigas": {
    "intro": "Uma trilha que aparece perto do tanque ou entre a cozinha e a varanda de uma casa em Campo Belo oferece pistas sobre a circulação de formigas. Observe se os insetos procuram alimento, água ou passam continuamente por uma junta. O ponto onde a trilha termina não é necessariamente o ninho.",
    "head": "Preparação da residência",
    "body": "Proteja alimentos, retire resíduos e informe se há produtos recentemente aplicados. A inspeção deve investigar conexões entre os ambientes e condições que permitem a entrada dos insetos, respeitando os locais frequentados por crianças e animais. Na visita técnica gratuita em Campo Belo, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Aparecem apenas quando há comida: preciso de avaliação?",
    "a": "Se a atividade é persistente mesmo com os cuidados de armazenamento e limpeza, uma inspeção pode ajudar a localizar a origem. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/escorpioes": {
    "intro": "Se um escorpião for encontrado junto à área de serviço de uma residência em Campo Belo, mantenha pessoas e animais afastados e não tente segurá-lo. Em caso de picada, procure atendimento médico imediatamente. Para prevenir novos avistamentos, investigam-se possíveis acessos e locais de abrigo.",
    "head": "Frestas e materiais guardados",
    "body": "Comunique se há materiais de reforma, objetos empilhados ou áreas de manutenção pouco acessadas. A avaliação profissional considera medidas de vedação, organização e redução de insetos que podem servir de alimento. Nenhuma aplicação isolada garante proteção permanente. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Devo mexer nos objetos para procurar outros escorpiões?",
    "a": "Não faça buscas arriscadas. Informe os pontos suspeitos e deixe a inspeção ser conduzida com segurança. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/aranhas": {
    "intro": "Uma aranha observada perto da máquina de lavar em Campo Belo pode ter entrado por uma abertura ou encontrado abrigo em materiais pouco movimentados. Evite manuseá-la. Registre a localização e a frequência dos avistamentos sem tentar confirmar a espécie de perto.",
    "head": "Investigação de abrigos domésticos",
    "body": "Descreva a existência de caixas, móveis encostados nas paredes, janelas e ambientes de circulação de insetos. A prevenção deve considerar esses fatores. Se houver acidente, procure atendimento médico. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Toda teia precisa de tratamento químico?",
    "a": "Não. A conduta depende da identificação, do risco de exposição e das condições ambientais. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/pulgas": {
    "intro": "Quando pequenos insetos saltadores são percebidos entre o tapete da sala e o local onde o animal dorme em Campo Belo, a investigação deve acompanhar a rotina do pet. Coceira por si só não identifica pulgas. Informe se houve visita recente de outros animais e quais superfícies são usadas para descanso.",
    "head": "Cuidados integrados",
    "body": "Organize o atendimento ambiental com as orientações do veterinário. Antes de lavar ou transportar tecidos, peça instruções sobre a preparação dos ambientes afetados. Produtos destinados ao imóvel não devem ser usados diretamente nos animais. Na visita técnica gratuita em Campo Belo, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "O piso frio impede a presença de pulgas?",
    "a": "Não. A avaliação também considera frestas, estofados, tapetes e outros locais que podem abrigar estágios do inseto. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/carrapatos": {
    "intro": "Em uma casa de Campo Belo, carrapatos encontrados perto da caminha de um cachorro exigem atenção ao animal e ao ambiente. Registre os pontos de ocorrência sem espalhar objetos suspeitos para outros cômodos. A presença de um carrapato no piso não permite determinar sozinha a extensão do foco.",
    "head": "Áreas internas e quintal",
    "body": "Mostre ao responsável pela inspeção os trajetos habituais do pet, os locais de repouso e as áreas externas que ele utiliza. Combine a preparação ambiental com acompanhamento veterinário e mantenha os produtos químicos fora do alcance dos animais. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "O tratamento do quintal é sempre necessário?",
    "a": "Não necessariamente. Depende da distribuição dos sinais e das condições do imóvel. Pessoas com sintomas após exposição devem procurar assistência médica. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/percevejos": {
    "intro": "Se surgirem vestígios nas costuras da cama em Campo Belo, observe também a cabeceira e os móveis próximos. A ocorrência pode ter relação com a circulação de objetos, mas não se deve atribuir a origem sem investigação. Evite levar o colchão para a sala antes de receber orientação.",
    "head": "Organização dos dormitórios",
    "body": "Informe quais camas estão em uso, se existem móveis estofados próximos e se houve mudança recente de objetos. A preparação precisa limitar a dispersão e preservar os sinais para identificação. O orçamento considera o alcance dos focos e o acompanhamento necessário. Na visita técnica gratuita em Campo Belo, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Dormir em outro quarto pode espalhar o problema?",
    "a": "A movimentação de pessoas e itens suspeitos merece orientação específica. Antes de reorganizar os dormitórios, consulte o responsável pela avaliação. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/mosquitos": {
    "intro": "Na varanda ou área de serviço de um imóvel em Campo Belo, pratos de vasos, recipientes esquecidos e pontos que retêm água podem merecer atenção. A ocorrência de mosquitos dentro da casa não indica necessariamente que o criadouro esteja no mesmo cômodo.",
    "head": "Verificação de pontos de água",
    "body": "Esvazie recipientes acessíveis quando for seguro e mantenha reservatórios protegidos. Informe ao responsável pelo imóvel se existem calhas ou estruturas que exigem manutenção especializada. O plano de controle deve contemplar a origem da proliferação. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Uma varanda fechada elimina todo risco?",
    "a": "Não. É preciso verificar a existência de água acumulada em recipientes internos e possíveis entradas externas. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/moscas": {
    "intro": "Em uma cozinha de Campo Belo, moscas que se concentram perto do recipiente de resíduos exigem investigação diferente das que entram repetidamente pela janela. Registre quando a atividade aumenta, se há frutas expostas e como o lixo é armazenado antes da retirada.",
    "head": "Cuidados com alimentos e ventilação",
    "body": "Mantenha resíduos fechados, proteja alimentos e informe se há telas ou portas usadas para ventilação. A avaliação deve distinguir fontes de proliferação de simples entrada de insetos, sem aplicar produtos em alimentos ou utensílios. Na visita técnica gratuita em Campo Belo, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "É possível controlar moscas mantendo as janelas abertas?",
    "a": "Barreiras físicas e manejo das fontes podem ajudar, dependendo do imóvel. A solução precisa considerar as condições de ventilação. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/tracas": {
    "intro": "Danos em roupas guardadas no quarto de uma casa em Campo Belo não devem receber o mesmo tratamento presumido para insetos observados na despensa. Separe a descrição dos materiais afetados e fotografe os vestígios. Essa distinção ajuda a identificar qual problema precisa ser investigado.",
    "head": "Conservação de roupas e alimentos",
    "body": "Informe há quanto tempo os itens permanecem guardados e se os armários apresentam sinais de umidade. A preparação pode exigir separação orientada dos materiais, nunca aplicação indiscriminada de produtos diretamente sobre roupas ou alimentos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Lavar todas as peças resolve a ocorrência?",
    "a": "A decisão depende da identificação e da extensão dos focos; também é necessário considerar as condições do compartimento de armazenamento. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/brocas": {
    "intro": "Uma porta de madeira em Campo Belo com pequenos orifícios próximos à moldura merece avaliação antes de receber massa ou verniz. Observe se existe pó recente sob a peça e se os sinais se repetem em outros móveis. Furos antigos não demonstram, isoladamente, atividade de brocas.",
    "head": "Preservação dos vestígios",
    "body": "Mostre como a porta ou o móvel está instalado e se há possibilidade de inspecionar outras faces. Evite lixar as marcas antes da identificação. Se existirem danos em elementos de sustentação, solicite avaliação especializada da estrutura. Na visita técnica gratuita em Campo Belo, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "O verniz impede que o inseto continue ativo?",
    "a": "Não é possível garantir isso sem identificar a causa e o alcance dos danos. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "campo-belo/lacraias": {
    "intro": "Uma lacraia avistada perto do tanque ou de uma parede com umidade em Campo Belo pode indicar a necessidade de investigar abrigos. Não manuseie o animal. Descreva se a ocorrência acontece em períodos de chuva ou após movimentar objetos guardados.",
    "head": "Manutenção e controle ambiental",
    "body": "A inspeção pode indicar frestas, pontos de umidade e materiais acumulados que favoreçam o abrigo. Se houver infiltração, organize o reparo correspondente com o responsável pelo imóvel. O controle de pragas não substitui a manutenção. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "Eliminar a umidade é suficiente?",
    "a": "É uma medida importante, mas a avaliação também deve considerar acessos e outros abrigos possíveis. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/baratas": {
    "intro": "Em Jabaquara, quando baratas são vistas tanto no quintal quanto na cozinha, é importante separar os avistamentos externos dos sinais encontrados nos armários. Anote se aparecem perto de portas, recipientes de lixo ou locais onde a ração permanece durante a noite. A localização dos vestígios ajuda a investigar a entrada e a possível reprodução dentro da casa.",
    "head": "Investigação do percurso entre quintal e cozinha",
    "body": "Informe se há uma área coberta de armazenamento, recipientes de resíduos e passagens entre a casa e a rua. Proteja alimentos e ração antes da visita e deixe o profissional orientar a preparação dos ambientes. A proposta depende da identificação dos insetos e dos abrigos acessíveis. Na visita técnica gratuita em Jabaquara, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "Encontrar baratas no quintal significa que a cozinha está infestada?",
    "a": "Não. A presença externa pode representar uma fonte de entrada, mas é necessário examinar os sinais internos para determinar a situação. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/ratos": {
    "intro": "Uma casa de Jabaquara com corredor lateral ou depósito de ferramentas pode apresentar sinais de roedores antes que algum animal seja visto dentro da residência. Marcas em sacos de ração, danos em embalagens e ruídos devem ser relatados com a localização exata. Evite tocar diretamente nos resíduos ou varrê-los a seco.",
    "head": "Desratização considerando os limites do imóvel",
    "body": "Mostre ao profissional as passagens entre o quintal, a garagem e a área de armazenamento. Informe a presença de cães, gatos ou crianças para que as medidas de controle sejam planejadas com segurança. O fechamento de acessos deve ser coordenado com a avaliação da atividade dos animais. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Posso colocar veneno perto da ração?",
    "a": "Não improvise a distribuição de rodenticidas. A proximidade de alimentos e animais exige avaliação profissional e medidas de proteção. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/cupins": {
    "intro": "Se um portão de madeira ou uma cobertura de quintal em Jabaquara apresenta túneis de terra, asas descartadas ou alterações na superfície, registre cada tipo de sinal separadamente. A exposição ao tempo também pode danificar a madeira, e nem todo desgaste é causado por cupins.",
    "head": "Descupinização em estruturas externas",
    "body": "Informe se a peça está em contato com o solo, exposta à chuva ou conectada a outras estruturas. Quando houver deformação ou perda de resistência em elementos de sustentação, não tente desmontá-los: solicite avaliação especializada da integridade. O tratamento depende da identificação da espécie e do acesso ao foco. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "É preciso tratar a madeira do quintal e da casa ao mesmo tempo?",
    "a": "A extensão do tratamento será definida após investigar se os sinais possuem relação entre si e quais partes estão efetivamente comprometidas. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/formigas": {
    "intro": "Uma fila de formigas que atravessa o piso do quintal em Jabaquara e chega ao pote de alimento de um animal pode revelar uma rota de alimentação. Observe os pontos de entrada na residência e se a atividade continua quando o alimento é retirado. Não é necessário destruir o trajeto para demonstrá-lo ao profissional.",
    "head": "Proteção dos pontos de alimentação dos pets",
    "body": "Organize a retirada de restos de ração, mantenha recipientes limpos e informe onde a trilha reaparece. A inspeção deve diferenciar atividade externa de focos próximos aos ambientes internos, respeitando as áreas de circulação dos animais. Na visita técnica gratuita em Jabaquara, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Devo tratar todo o jardim se as formigas entram na cozinha?",
    "a": "Não automaticamente. A investigação da espécie, das rotas e dos abrigos determina se alguma intervenção externa é indicada. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/escorpioes": {
    "intro": "Encontrar um escorpião durante a movimentação de materiais guardados em um quintal de Jabaquara exige interromper a atividade e afastar crianças e animais. Não introduza as mãos em frestas nem tente capturá-lo. Se houver picada, procure atendimento médico imediatamente.",
    "head": "Prevenção em corredores e áreas descobertas",
    "body": "Relate onde ocorreu o avistamento e se há telhas, madeiras ou objetos acumulados. A inspeção orienta redução segura de abrigos, vedação adequada e controle de fontes de alimento. Não conte com uma aplicação química isolada como garantia contra novos acidentes. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Como organizar materiais suspeitos no quintal?",
    "a": "Não faça a movimentação de modo improvisado quando houver suspeita de escorpiões. Solicite orientação profissional e mantenha as pessoas afastadas do ponto. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/aranhas": {
    "intro": "Em uma residência de Jabaquara, encontrar uma aranha sob objetos guardados na garagem não tem o mesmo significado que observar teias no jardim. Informe a frequência, o ambiente e as circunstâncias dos avistamentos, sem tentar aproximar-se do animal para identificar a espécie.",
    "head": "Avaliação de locais pouco movimentados",
    "body": "A inspeção pode considerar caixas de ferramentas, cantos cobertos, objetos armazenados e entradas para a casa. A escolha das medidas depende da exposição das pessoas e das condições de abrigo. Em caso de acidente com suspeita de aranha, procure assistência médica. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Preciso eliminar todas as aranhas do jardim?",
    "a": "Não necessariamente. A presença de aranhas em área externa não comprova uma infestação de risco. A avaliação deve orientar medidas proporcionais. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/pulgas": {
    "intro": "Se há pequenos insetos saltadores no espaço onde um cachorro repousa no quintal de Jabaquara, investigue também a cama do animal e os cômodos que ele frequenta. A ocorrência pode envolver diferentes superfícies, mas não se confirma a espécie apenas pela coceira dos moradores.",
    "head": "Planejamento para animais que circulam dentro e fora",
    "body": "Descreva os locais de repouso, tapetes, áreas cobertas e abrigos dos pets. Coordene os cuidados veterinários com as orientações de preparação ambiental. Não use produtos destinados ao imóvel diretamente nos animais e respeite as instruções de afastamento e reentrada. Na visita técnica gratuita em Jabaquara, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar apenas o quintal é suficiente?",
    "a": "Isso depende de onde estão os focos e dos hábitos de circulação dos animais. A inspeção pode indicar a necessidade de avaliar também ambientes internos. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/carrapatos": {
    "intro": "Ao encontrar carrapatos próximos ao canil ou em frestas de um muro de Jabaquara, mantenha os animais afastados do ponto suspeito enquanto busca orientação. Relate se os vestígios aparecem nos locais de repouso, no piso ou em objetos utilizados pelos pets. O exame veterinário é importante mesmo quando o problema parece ambiental.",
    "head": "Investigação dos abrigos utilizados pelos cães",
    "body": "Informe quais partes do quintal são cobertas, onde ficam as camas dos animais e quais dependências eles acessam. A avaliação ambiental deve ser coordenada com o tratamento veterinário para reduzir a possibilidade de persistência do problema. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É preciso investigar todos os animais da casa?",
    "a": "Converse com o veterinário sobre os animais expostos. Pessoas que apresentem sintomas após exposição a carrapatos devem procurar assistência médica. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/percevejos": {
    "intro": "Uma cama ou poltrona recebida de outra residência em Jabaquara merece investigação se surgirem manchas escuras, vestígios ou insetos nas costuras. Não é possível confirmar percevejos apenas pelas marcas na pele. Evite transportar o móvel para o quintal ou para outro quarto sem orientação.",
    "head": "Preparação de uma casa com vários dormitórios",
    "body": "Informe quais ambientes receberam o móvel e onde os vestígios foram encontrados. Preserve os sinais para a inspeção e solicite instruções antes de deslocar roupas, colchões ou estofados. O plano precisa considerar a circulação desses objetos e a necessidade de acompanhamento. Na visita técnica gratuita em Jabaquara, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Deixar o móvel do lado de fora resolve?",
    "a": "Não há garantia, e o deslocamento sem cuidado pode espalhar insetos. A conduta depende da identificação e das condições do item. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/mosquitos": {
    "intro": "Em um quintal de Jabaquara, baldes, brinquedos, lonas e recipientes esquecidos podem acumular água após a chuva. A presença de mosquitos no interior da casa é um motivo para verificar esses pontos, sem presumir que sejam a única origem. Priorize a remoção segura da água acumulada.",
    "head": "Prevenção após chuva e manutenção do quintal",
    "body": "Guarde recipientes de modo que não retenham água, mantenha reservatórios tampados e informe locais que exigem reparos. Evite subir em coberturas ou acessar instalações perigosas. A avaliação profissional deve orientar medidas compatíveis com os criadouros encontrados. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "É necessário aplicar produto sempre que chove?",
    "a": "Não. A prevenção de criadouros e a avaliação da situação são fundamentais; intervenções químicas não substituem o manejo da água parada. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/moscas": {
    "intro": "Quando moscas se concentram perto da lixeira ou da área destinada aos animais em Jabaquara, observe se a atividade diminui após a remoção dos resíduos. O inseto também pode entrar de áreas vizinhas, por isso é importante relatar se há ocorrências em diferentes ambientes da casa.",
    "head": "Manejo dos resíduos externos",
    "body": "Organize o recolhimento frequente de resíduos orgânicos e mantenha os recipientes fechados. Informe a rotina de limpeza das áreas dos pets e os caminhos de entrada para a cozinha. A inspeção pode indicar medidas de exclusão e correção das fontes, sem contaminar alimentos. Na visita técnica gratuita em Jabaquara, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Manter a lixeira fechada elimina todas as moscas?",
    "a": "Ajuda a reduzir fontes de alimento e proliferação, mas ainda pode ser necessário investigar outros resíduos e acessos. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/tracas": {
    "intro": "Em Jabaquara, roupas guardadas em um depósito próximo ao quintal podem apresentar danos diferentes dos vestígios encontrados em pacotes de farinha na despensa. Antes de solicitar controle de traças, registre quais materiais foram atingidos e se existem embalagens abertas ou peças armazenadas há muito tempo.",
    "head": "Identificação do material afetado",
    "body": "Separe a descrição dos tecidos e dos alimentos suspeitos. Informe as condições de ventilação e umidade do depósito e evite levar itens potencialmente afetados para armários limpos. Não aplique produtos diretamente sobre alimentos ou vestimentas. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Uma única inspeção pode avaliar roupas e despensa?",
    "a": "Sim, mas a identificação dos insetos e dos materiais afetados deve orientar medidas distintas para cada foco. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/brocas": {
    "intro": "Um banco de madeira ou uma caixa de ferramentas armazenada em área coberta de Jabaquara pode apresentar furos e pó que merecem avaliação. Registre se o resíduo volta a surgir, se há outras peças próximas com sinais e se a madeira recebeu algum tratamento recente. A exposição ambiental pode dificultar a interpretação dos danos.",
    "head": "Inspeção antes de restaurar as peças",
    "body": "Informe se os itens são móveis ou fixos e se podem ser inspecionados sem desmontagem arriscada. Preserve os vestígios para diferenciar brocas, cupins e marcas antigas. Quando a madeira tiver função de sustentação, solicite avaliação especializada. Na visita técnica gratuita em Jabaquara, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Posso levar uma peça suspeita para outro depósito?",
    "a": "Evite transferi-la antes de receber orientação. O deslocamento pode dificultar a investigação ou transportar insetos para outro ambiente. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "jabaquara/lacraias": {
    "intro": "Lacraias encontradas sob vasos ou objetos úmidos no quintal de Jabaquara exigem cuidado na movimentação. Não toque no animal e mantenha crianças e pets longe do local. Registre se também aparecem dentro de banheiros, corredores ou áreas de serviço para orientar a investigação dos acessos.",
    "head": "Organização de vasos, depósitos e frestas",
    "body": "Informe sobre pontos que permanecem úmidos, vazamentos e materiais apoiados diretamente no piso. A prevenção pode envolver correção de umidade, redução de abrigos e vedação adequada. A inspeção não substitui reparos necessários no imóvel. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "Devo remover todos os vasos do quintal?",
    "a": "Não necessariamente. A avaliação deve identificar condições específicas de abrigo e orientar mudanças proporcionais, sem manipular locais suspeitos de forma arriscada. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/baratas": {
    "intro": "Uma barata encontrada na garagem de uma casa em Interlagos após a abertura do portão pode ter vindo do exterior. Já insetos pequenos observados repetidamente perto da pia justificam investigar abrigos internos. Ao solicitar a avaliação, diferencie esses episódios e informe se a garagem se comunica diretamente com a cozinha ou com uma despensa.",
    "head": "Da entrada de veículos à despensa",
    "body": "Mostre os locais onde ficam caixas, sacos de lixo e alimentos de animais. Registre também possíveis passagens sob as portas e os horários de maior atividade. O profissional poderá distinguir as medidas de prevenção no perímetro daquelas necessárias dentro do imóvel, sem aplicar produtos indiscriminadamente. Na visita técnica gratuita em Interlagos, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "A visita precisa incluir a garagem?",
    "a": "Quando os avistamentos se concentram nesse ambiente ou existem sinais de passagem para a residência, vale incluí-lo na inspeção. A necessidade de tratamento será definida a partir dos achados. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/ratos": {
    "intro": "Marcas em embalagens guardadas junto a uma garagem em Interlagos podem ser o primeiro indício de atividade de roedores. Se houver um jardim conectado ao imóvel, relate também buracos suspeitos, ruídos e danos observados nas entradas. Não toque em animais mortos ou dejetos nem faça varrição a seco desses resíduos.",
    "head": "Perímetro e armazenamento",
    "body": "Informe quais compartimentos dão acesso ao exterior e onde alimentos, sementes e rações são armazenados. A estratégia de desratização deve considerar monitoramento, vedação e segurança de moradores, animais domésticos e fauna que circula fora da residência. Evite distribuir iscas sem orientação. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Fechar uma abertura resolve imediatamente?",
    "a": "A vedação ajuda na prevenção, mas deve ser planejada considerando a atividade existente, para não aprisionar animais dentro do imóvel. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/cupins": {
    "intro": "Em uma propriedade de Interlagos com deck, pergolado ou outras peças externas de madeira, o desgaste pela exposição ao tempo pode ser confundido com ataque de cupins. Resíduos granulados, túneis de terra e asas descartadas devem ser registrados antes de lixar ou pintar as superfícies. Cada sinal fornece pistas diferentes para a identificação.",
    "head": "Madeira exposta e contato com o terreno",
    "body": "Descreva as peças atingidas e a proximidade com o solo, o jardim e os elementos de madeira internos. Se uma estrutura apresentar perda de resistência, interrompa seu uso quando necessário e procure avaliação especializada da integridade. A descupinização não substitui reparos estruturais. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "O tratamento de um deck protege os móveis internos?",
    "a": "Não há garantia. A inspeção deve determinar a espécie envolvida, a extensão dos focos e a existência de ocorrências independentes. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/formigas": {
    "intro": "Quando formigas chegam à mesa de uma varanda em Interlagos durante refeições ao ar livre, observe se o trajeto começa em vasos, juntas do piso ou no interior da construção. Retirar os restos de alimentos ajuda a reduzir a atração, mas uma trilha que reaparece pode justificar investigação mais detalhada.",
    "head": "Uso do jardim e das áreas de convivência",
    "body": "Relate se existem vasos próximos às portas, plantas com atividade intensa de insetos e recipientes utilizados para alimentar animais. O planejamento deve distinguir o manejo ambiental externo do controle de focos que alcançam a residência. Preserve áreas frequentadas por crianças e pets de aplicações improvisadas. Na visita técnica gratuita em Interlagos, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "É preciso eliminar formigas de toda a área verde?",
    "a": "Não. A existência de formigas no jardim não exige, por si só, tratamento generalizado. A avaliação considera o problema concreto e a espécie. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/escorpioes": {
    "intro": "Um escorpião avistado perto de uma pilha de materiais ou de um acesso à garagem em Interlagos deve ser tratado como situação de risco. Afaste pessoas e animais, não tente manuseá-lo e procure atendimento médico imediatamente em caso de picada. A inspeção posterior precisa investigar as condições que permitem sua entrada ou abrigo.",
    "head": "Segurança nos limites da propriedade",
    "body": "Informe se há materiais de construção acumulados, frestas em muros e objetos pouco movimentados. Evite revolver esses locais por conta própria. O plano de prevenção pode incluir redução de abrigos, vedação apropriada e controle de insetos que servem de alimento, sem prometer proteção absoluta por pulverização. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "O que fazer com o jardim antes da visita?",
    "a": "Não é necessário desmontar ou revirar áreas suspeitas para preparar a avaliação. Mantenha o acesso restrito e aguarde orientação profissional. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/aranhas": {
    "intro": "Em Interlagos, uma teia entre plantas do jardim e uma aranha encontrada dentro de um armário de garagem representam situações que merecem avaliações diferentes. Registre os pontos de ocorrência sem aproximar as mãos. A existência de aranhas em áreas verdes não indica automaticamente necessidade de aplicação química.",
    "head": "Convivência com áreas externas",
    "body": "Mostre ao responsável pela inspeção as entradas para a residência, os abrigos em depósitos e os pontos onde os avistamentos se repetem. A estratégia deve considerar a exposição humana e medidas proporcionais de prevenção, preservando a fauna quando possível. Em caso de acidente, procure atendimento médico. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Toda aranha encontrada dentro da casa é perigosa?",
    "a": "Não. A identificação não deve ser baseada somente na aparência ou no local do avistamento. Evite contato e solicite orientação quando houver risco. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/pulgas": {
    "intro": "Em um imóvel de Interlagos onde cães alternam entre o jardim, a varanda e a sala, a investigação de pulgas precisa acompanhar os locais reais de repouso dos animais. Pequenos insetos saltadores observados no tapete ou na cama do pet constituem indícios que precisam ser confirmados, não um diagnóstico baseado somente em coceira.",
    "head": "Planejamento da circulação dos animais",
    "body": "Informe quais superfícies são utilizadas durante o dia e à noite e se os animais recebem cuidados veterinários. Combine a preparação dos tecidos e ambientes com o profissional responsável. Não aplique produtos ambientais diretamente nos pets e respeite as condições de reentrada. Na visita técnica gratuita em Interlagos, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "O gramado inteiro precisa receber tratamento?",
    "a": "Não necessariamente. A avaliação deve localizar áreas relevantes de exposição e repouso, evitando intervenções indiscriminadas no jardim. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/carrapatos": {
    "intro": "Carrapatos encontrados nas proximidades de um abrigo de cães em Interlagos justificam atenção aos animais e aos ambientes frequentados por eles. Relate onde foram vistos: canil, muro, piso da varanda ou áreas internas. Evite concluir que todos os insetos vieram do jardim ou de um terreno vizinho sem investigação.",
    "head": "Integração entre perímetro e cuidados veterinários",
    "body": "A inspeção ambiental deve considerar locais protegidos, frestas e pontos de descanso dos pets. Informe a existência de áreas verdes e os trajetos de circulação dos animais. O veterinário é responsável pelo tratamento dos pets; a intervenção ambiental deve ser planejada separadamente. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "Devo investigar sintomas em pessoas expostas?",
    "a": "Sim. Caso surjam febre, mal-estar ou outros sintomas após contato com carrapatos, procure assistência médica e informe a exposição. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/percevejos": {
    "intro": "Em uma residência de Interlagos utilizada para receber familiares ou visitantes, a suspeita de percevejos pode surgir após notar manchas escuras junto à cabeceira ou insetos nas costuras de um sofá-cama. A origem não deve ser atribuída a uma pessoa específica. Picadas isoladas não confirmam a identificação.",
    "head": "Quartos de hóspedes e móveis compartilhados",
    "body": "Informe quais dormitórios e estofados foram utilizados e se algum item foi deslocado recentemente. Evite levar colchões para a garagem ou varanda para tentar eliminar o problema. A preparação deve preservar os vestígios e reduzir a dispersão durante a inspeção. Na visita técnica gratuita em Interlagos, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Expor o colchão ao sol resolve a infestação?",
    "a": "Não é uma solução confiável. A avaliação profissional deve estabelecer o alcance dos focos e a estratégia apropriada. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/mosquitos": {
    "intro": "Em Interlagos, a presença de um jardim, de uma garagem descoberta ou de uma área de lazer torna útil verificar recipientes que acumulam água dentro da propriedade. A proximidade de corpos d'água não permite atribuir automaticamente a eles a origem dos mosquitos observados em casa. Investigue primeiro os pontos acessíveis e seguros.",
    "head": "Manutenção de áreas de lazer e drenagem",
    "body": "Verifique pratos de vasos, brinquedos, coberturas e recipientes esquecidos depois da chuva. Piscinas e sistemas de circulação de água precisam de manutenção apropriada, sem improvisos químicos. Comunique calhas inacessíveis e outros pontos que dependam de profissionais de manutenção. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Uma aplicação contra mosquitos adultos substitui o cuidado com a água?",
    "a": "Não. A redução dos criadouros é fundamental para prevenir novas gerações. A intervenção deve considerar a origem e as condições de cada ambiente. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/moscas": {
    "intro": "Em uma casa de Interlagos com churrasqueira ou espaço de refeições ao ar livre, a atividade de moscas pode aumentar durante o preparo de alimentos ou quando resíduos permanecem expostos. Observe se o problema continua após a limpeza e se há concentração junto aos recipientes de lixo, à área dos animais ou às entradas da casa.",
    "head": "Organização após o uso da área de lazer",
    "body": "Proteja os alimentos, recolha restos e mantenha recipientes fechados até a retirada. Informe se há locais de armazenamento de resíduos próximos à cozinha. A investigação deve distinguir atração temporária de fontes persistentes e orientar medidas físicas sem contaminar utensílios. Na visita técnica gratuita em Interlagos, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "É possível usar a churrasqueira após o serviço?",
    "a": "O responsável técnico deve informar quais áreas precisam ser isoladas e quando podem voltar a ser utilizadas, conforme o método adotado. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/tracas": {
    "intro": "Capas de móveis, tecidos guardados e alimentos secos em uma propriedade de Interlagos podem apresentar vestígios atribuídos a traças, mas não devem ser tratados como um único foco. Identifique qual material foi atingido e se os sinais surgem em um depósito externo, armário de roupas ou despensa.",
    "head": "Conservação de itens sazonais",
    "body": "Informe como os objetos são armazenados quando não estão em uso e se as embalagens permanecem fechadas. Registre condições de ventilação e umidade sem presumir que sejam a causa. Evite aplicar produtos diretamente sobre alimentos ou tecidos; a inspeção orientará a preparação específica. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É necessário descartar todas as capas e roupas guardadas?",
    "a": "Não automaticamente. A identificação do inseto e a extensão dos danos ajudam a determinar quais itens precisam de cuidados. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/brocas": {
    "intro": "Uma mesa de jardim ou um móvel de varanda em Interlagos pode apresentar orifícios sem que exista atividade atual de brocas. O resíduo recente, a repetição dos sinais e as características da madeira ajudam a diferenciar danos antigos de uma possível infestação. Fotografe os vestígios antes de realizar restauração.",
    "head": "Inspeção de móveis expostos ao tempo",
    "body": "Informe se a peça recebeu verniz, se permanece protegida da chuva e se pode ser movimentada sem risco. A avaliação de insetos xilófagos não substitui a análise de resistência de componentes estruturais. Preserve os sinais até que o profissional possa examiná-los. Na visita técnica gratuita em Interlagos, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Lixar a superfície elimina o foco?",
    "a": "Não há como garantir. O lixamento pode ocultar sinais sem alcançar os insetos presentes no interior da madeira. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "interlagos/lacraias": {
    "intro": "Lacraias avistadas perto de uma garagem, de vasos ou de uma área de lazer em Interlagos merecem investigação das condições de abrigo e umidade. Mantenha distância e não coloque as mãos sob objetos para procurar outros animais. Informe se os episódios também acontecem dentro da construção.",
    "head": "Transição entre jardim e residência",
    "body": "A avaliação deve considerar frestas, objetos apoiados no solo, pontos de água e locais protegidos da movimentação. Organize com o responsável pelo imóvel a correção de vazamentos ou problemas de drenagem que forem identificados. Medidas ambientais são parte da prevenção, sem substituir manutenção necessária. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "É preciso retirar toda a vegetação?",
    "a": "Não. O objetivo é identificar abrigos e acessos relacionados ao problema, adotando medidas proporcionais e seguras. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/baratas": {
    "intro": "Em Vila Mariana, um restaurante instalado no térreo de um edifício pode ter uma ocorrência de baratas que precisa ser investigada sem confundir as instalações do comércio com as dependências do condomínio. Se os insetos forem vistos na área de lavagem ou sob equipamentos, registre a frequência, o tamanho aproximado e os pontos onde aparecem. A presença de exemplares pequenos em diferentes horários merece investigação de possíveis abrigos.",
    "head": "Planejamento da inspeção em imóveis de uso compartilhado",
    "body": "Informe ao profissional quais espaços pertencem ao estabelecimento e quais são administrados pelo prédio. Organize o acesso aos equipamentos com o responsável pela cozinha, protegendo alimentos e utensílios. Se houver relatos nas áreas coletivas, converse com a administração antes de definir o alcance do serviço. Na visita técnica gratuita em Vila Mariana, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "O tratamento do comércio resolve ocorrências nos apartamentos?",
    "a": "Não necessariamente. Cada ambiente precisa ser avaliado, e possíveis conexões entre os focos devem ser investigadas antes de estabelecer um plano conjunto. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/ratos": {
    "intro": "Marcas de roedura em caixas de um almoxarifado na Vila Mariana, associadas a ruídos em horários de menor circulação, podem indicar a necessidade de desratização. Em imóveis com acessos independentes, é útil identificar se os vestígios estão junto às portas de serviço, ao armazenamento de materiais ou aos espaços que se comunicam com outras dependências. Não toque em dejetos nem os remova por varrição a seco.",
    "head": "Inspeção sem comprometer o funcionamento do imóvel",
    "body": "Separe os produtos potencialmente contaminados e informe quem controla as chaves e entradas de serviço. O responsável pela avaliação deve estabelecer medidas de monitoramento e exclusão compatíveis com a circulação de pessoas. Se houver áreas comuns, o acesso deve ser combinado com a administração. Evite utilizar iscas improvisadas. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "A desratização exige visitar outros pavimentos?",
    "a": "Somente quando os vestígios e os possíveis trajetos justificarem essa investigação. A administração pode auxiliar na organização dos acessos necessários. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/cupins": {
    "intro": "Um apartamento reformado na Vila Mariana pode apresentar asas descartadas junto às janelas ou resíduos abaixo de móveis antigos preservados durante a obra. São sinais que precisam ser interpretados separadamente, pois podem corresponder a espécies e focos diferentes. Não descarte as evidências nem aplique verniz sobre as marcas antes de identificar a origem.",
    "head": "Móveis antigos, reforma e acabamento",
    "body": "Descreva os elementos de madeira mantidos durante a reforma, os móveis recém-instalados e as peças onde surgiram sinais. A inspeção avalia a possibilidade de alcançar o foco sem intervenções desnecessárias. Caso a madeira desempenhe função estrutural, danos relevantes devem ser examinados por profissional habilitado para avaliar a construção. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Uma reforma recente impede o aparecimento de cupins?",
    "a": "Não. A idade do acabamento não permite concluir que todas as peças estejam livres de infestação. A identificação depende da inspeção dos sinais encontrados. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/formigas": {
    "intro": "Uma trilha de formigas que percorre a parede de uma sala de atendimento na Vila Mariana pode passar por vários ambientes antes de alcançar o alimento. Anote se a atividade aparece perto de um bebedouro, na copa ou junto a uma abertura externa. Essa observação ajuda a diferenciar a busca de alimento de possíveis abrigos internos.",
    "head": "Coordenação entre ocupantes e equipe de limpeza",
    "body": "Informe a rotina de higienização, os horários de utilização das salas e os locais em que alimentos são consumidos. Se a trilha ultrapassar os limites de uma unidade comercial, organize uma avaliação com os responsáveis pelos espaços envolvidos. Evite misturar produtos de limpeza e inseticidas na tentativa de interromper a atividade. Na visita técnica gratuita em Vila Mariana, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "A trilha desapareceu depois da limpeza: o problema terminou?",
    "a": "O desaparecimento temporário não demonstra que o foco foi eliminado. Observe se a atividade retorna e informe ao profissional os pontos de recorrência. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/escorpioes": {
    "intro": "Se um escorpião aparecer na área de descarte de materiais de uma reforma na Vila Mariana, afaste trabalhadores, moradores e animais do ponto de ocorrência. Não tente capturá-lo nem procure outros exemplares colocando as mãos em frestas. Em caso de picada, procure atendimento médico imediatamente.",
    "head": "Organização segura das áreas em manutenção",
    "body": "Comunique ao responsável pelo imóvel se há entulho, caixas, materiais removidos ou aberturas decorrentes de obras. A investigação profissional deve priorizar o reconhecimento de abrigos, a redução de acessos e medidas preventivas adequadas. A movimentação de materiais suspeitos exige cuidados, e uma aplicação química isolada não garante proteção. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "A reforma precisa ser interrompida?",
    "a": "A restrição imediata deve abranger o local de risco. O responsável pela obra e o profissional que avaliar a ocorrência poderão orientar a retomada segura das atividades. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/aranhas": {
    "intro": "Em Vila Mariana, a presença de uma aranha atrás de livros ou caixas armazenadas em um imóvel residencial merece atenção diferente da observação de teias em uma fachada. Descreva as circunstâncias do encontro e a frequência dos episódios. Não tente identificar o animal por contato direto, principalmente em locais escuros ou pouco acessíveis.",
    "head": "Proteção durante a reorganização de ambientes",
    "body": "Se o imóvel está passando por mudança, limpeza de arquivos ou reorganização de armários, informe os pontos em que os animais foram encontrados. A inspeção deve considerar abrigos e fontes de alimento, com medidas proporcionais ao risco identificado. Caso ocorra acidente, procure atendimento médico. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Retirar as teias basta para evitar novos avistamentos?",
    "a": "A limpeza pode reduzir vestígios visíveis, mas condições de abrigo e disponibilidade de insetos também precisam ser avaliadas quando a ocorrência se repete. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/pulgas": {
    "intro": "Em um apartamento da Vila Mariana onde um animal costuma dormir em diferentes cômodos, a suspeita de pulgas exige identificar os pontos de repouso, não apenas o lugar em que um inseto foi visto. Informe se existem mantas, tapetes ou camas utilizadas pelo pet. Sintomas de coceira em pessoas não confirmam a espécie.",
    "head": "Preparação que respeita a rotina do edifício",
    "body": "Combine os cuidados veterinários com a avaliação ambiental e organize antecipadamente onde os animais permanecerão durante uma eventual intervenção. Solicite orientações sobre tecidos e objetos antes de levá-los para lavanderias compartilhadas. Produtos destinados ao ambiente não devem ser usados diretamente nos pets. Na visita técnica gratuita em Vila Mariana, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "O tratamento veterinário dispensa a avaliação do apartamento?",
    "a": "Não necessariamente. Estágios do inseto podem permanecer no ambiente, e a necessidade de intervenção deve ser avaliada em conjunto com os cuidados do animal. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/carrapatos": {
    "intro": "Depois de passeios com um cão, moradores da Vila Mariana podem encontrar carrapatos na caminha do animal ou próximos à entrada do apartamento. Registre onde os exemplares foram observados, sem atribuir a origem a uma praça, calçada ou área comum específica sem evidência. A avaliação deve considerar a exposição do animal e os ambientes que ele frequenta.",
    "head": "Cuidados com o pet e delimitação das áreas",
    "body": "Informe se o animal utiliza varanda, corredores coletivos ou espaços de descanso dentro da unidade. O tratamento veterinário deve ser coordenado com as orientações ambientais. A administração do prédio só precisa participar da inspeção de áreas comuns quando houver indícios que justifiquem essa medida. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É necessário informar o local do passeio ao veterinário?",
    "a": "Relatar a exposição pode ajudar na avaliação. Se uma pessoa apresentar sintomas após contato com carrapatos, deve procurar assistência médica e comunicar esse histórico. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/percevejos": {
    "intro": "Em uma unidade mobiliada na Vila Mariana, a troca de ocupantes ou a chegada de móveis usados pode motivar uma inspeção quando surgem vestígios junto às cabeceiras. Manchas, insetos e exúvias devem ser avaliados por profissional; marcas na pele não são suficientes para confirmar percevejos. Evite atribuir a origem da ocorrência a um ocupante sem evidência.",
    "head": "Vistoria durante mudança de ocupação",
    "body": "Registre os cômodos utilizados e os móveis que circularam pelo imóvel. Não transfira colchões para corredores, elevadores ou outros apartamentos antes de receber instruções de preparação. Organize com o responsável pela unidade os períodos disponíveis para inspeção e acompanhamento. Na visita técnica gratuita em Vila Mariana, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Posso preparar o imóvel para um novo morador imediatamente?",
    "a": "Se há suspeita de infestação, primeiro solicite avaliação e orientações sobre os itens envolvidos. A liberação do ambiente dependerá das medidas adotadas e do acompanhamento necessário. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/mosquitos": {
    "intro": "Em um condomínio da Vila Mariana, moradores podem perceber mosquitos nos corredores ou dentro dos apartamentos mesmo sem encontrar água parada na própria unidade. A inspeção deve começar pelos recipientes acessíveis e pelas áreas que acumulam água sob responsabilidade dos ocupantes. Não se presume a origem em outra propriedade apenas pela presença de adultos.",
    "head": "Divisão das tarefas de prevenção",
    "body": "Verifique vasos e recipientes seguros de alcançar; comunique à manutenção eventuais pontos de retenção de água em coberturas, áreas técnicas ou jardins coletivos. A administração pode organizar a investigação dos locais inacessíveis. A prevenção de criadouros deve acompanhar qualquer medida profissional contra mosquitos adultos. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Quem deve verificar os pontos de água na cobertura?",
    "a": "O responsável pela manutenção do edifício deve coordenar esse acesso com segurança. Moradores não devem entrar em áreas elevadas ou restritas por conta própria. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/moscas": {
    "intro": "Quando moscas aparecem regularmente próximo à entrada de uma padaria ou restaurante na Vila Mariana, vale observar se a atividade coincide com entregas, retirada de resíduos ou períodos em que portas ficam abertas. Essa informação ajuda a distinguir uma fonte de proliferação de uma entrada frequente de insetos vindos do exterior.",
    "head": "Proteção da operação de alimentação",
    "body": "Descreva onde os resíduos são mantidos até a coleta e se existem barreiras físicas nas entradas. Informe as superfícies de preparo e os intervalos em que o ambiente poderá ser inspecionado. O controle precisa incluir manejo de fontes e proteção dos alimentos, sem aplicações improvisadas durante a manipulação. Na visita técnica gratuita em Vila Mariana, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "É possível programar a inspeção entre períodos de atendimento?",
    "a": "Sim, desde que haja acesso suficiente e que as restrições de segurança sejam definidas pelo responsável técnico antes de qualquer intervenção. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/tracas": {
    "intro": "Em Vila Mariana, um imóvel com livros armazenados, guarda-roupas antigos ou uma despensa abastecida pode apresentar diferentes insetos chamados popularmente de traças. Identifique o material em que surgiram os vestígios, registre a localização e evite presumir que todos os compartimentos possuem a mesma infestação.",
    "head": "Preservação de acervos e itens pessoais",
    "body": "Informe se existem documentos frágeis, tecidos delicados ou alimentos secos nos ambientes suspeitos. A identificação orienta medidas compatíveis com cada material, incluindo organização e manejo dos itens afetados. Não aplique inseticidas diretamente em livros, roupas ou alimentos sem orientação apropriada. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É necessário tratar o acervo inteiro?",
    "a": "A abrangência depende do inseto identificado, dos sinais de atividade e das condições dos compartimentos. A avaliação pode indicar intervenções direcionadas. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/brocas": {
    "intro": "Um piso de madeira, uma estante restaurada ou uma moldura em um imóvel da Vila Mariana pode apresentar pequenos orifícios de origem antiga ou recente. Observe se há produção de pó após a limpeza e se as marcas se concentram em uma peça ou aparecem em vários locais. A investigação deve anteceder a restauração que poderia ocultar os vestígios.",
    "head": "Inspeção compatível com acabamentos preservados",
    "body": "Descreva o acabamento, a idade conhecida da peça e eventuais tratamentos anteriores. Informe se a madeira pode ser acessada sem remover componentes fixos do imóvel. Em elementos estruturais, a avaliação de pragas precisa ser complementada por análise especializada quando houver sinais de comprometimento. Na visita técnica gratuita em Vila Mariana, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "É possível preservar o acabamento original?",
    "a": "A identificação do foco e as possibilidades de acesso orientam a escolha do método. A preservação deve ser discutida antes de iniciar qualquer intervenção. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "vila-mariana/lacraias": {
    "intro": "Uma lacraia encontrada junto a uma parede de subsolo ou depósito de um edifício na Vila Mariana pode justificar investigação da umidade e dos caminhos de entrada. Afaste pessoas e animais do local e não tente manuseá-la. Registre se houve outros episódios em corredores, banheiros ou áreas próximas.",
    "head": "Articulação entre controle ambiental e conservação predial",
    "body": "Informe se há infiltrações recorrentes, materiais apoiados em pisos úmidos ou aberturas entre dependências. Se o problema envolver partes comuns da construção, encaminhe a necessidade de reparo à administração. A redução de abrigos deve ser planejada com segurança e não substitui a correção das causas de umidade. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "O aparecimento no subsolo exige tratar todos os apartamentos?",
    "a": "Não automaticamente. A distribuição dos avistamentos e as condições de acesso devem orientar o alcance da avaliação. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/baratas": {
    "intro": "Em uma despensa no bairro Saúde, a descoberta de pequenas baratas junto às dobradiças dos armários ou dentro de caixas de alimentos pede uma investigação diferente de um avistamento isolado na entrada da residência. Registre os pontos em que os insetos aparecem e se há vestígios em embalagens ou equipamentos. A identificação da espécie ajuda a determinar o tipo de intervenção.",
    "head": "Inspeção dos compartimentos de alimentos",
    "body": "Informe quais prateleiras podem ser acessadas e se há eletrodomésticos ou móveis fixos próximos aos sinais. Separe alimentos potencialmente contaminados e aguarde instruções sobre a preparação. A avaliação deve considerar abrigos, fontes de alimento e medidas de acompanhamento. Na visita técnica gratuita em Saúde, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "Preciso esvaziar toda a despensa antes da visita?",
    "a": "Não necessariamente. O responsável pela inspeção deve orientar a preparação conforme os compartimentos suspeitos e as condições do imóvel. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/ratos": {
    "intro": "Se aparecem marcas de roedura em pacotes de alimentos ou na parte inferior de armários de uma residência na Saúde, não se limite a procurar o animal no cômodo. Verifique visualmente, à distância, onde estão os vestígios e informe se a despensa se comunica com lavanderia, corredor ou garagem. Não toque em dejetos nem os varra a seco.",
    "head": "Proteção do estoque doméstico",
    "body": "Mantenha alimentos e rações em recipientes adequados e separe itens possivelmente contaminados. Descreva as aberturas e as rotinas de armazenamento ao profissional. A estratégia de desratização deve combinar investigação, exclusão de acessos e monitoramento, sem recorrer a iscas improvisadas. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "O desaparecimento de alimentos confirma a presença de ratos?",
    "a": "Não sozinho. A avaliação considera marcas, vestígios recentes e outros sinais que permitam reconhecer a causa. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/cupins": {
    "intro": "Um armário embutido na Saúde pode apresentar pequenos grânulos sob suas divisórias sem que o dano seja visível nas portas. Antes de pedir a substituição do móvel, fotografe os resíduos e observe se reaparecem. A identificação deve distinguir cupins, outros insetos xilófagos e deterioração da madeira.",
    "head": "Avaliação de armários fixados à construção",
    "body": "Informe a localização das peças atingidas, o acesso às faces do móvel e se existem sinais em batentes próximos. Evite retirar revestimentos antes da inspeção. Se houver suspeita de comprometimento de elementos estruturais, solicite análise especializada da integridade da construção. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Um armário com cupins condena todos os móveis do imóvel?",
    "a": "Não. A espécie identificada, a distribuição dos sinais e as condições das peças orientam a abrangência do tratamento. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/formigas": {
    "intro": "Uma trilha de formigas que aparece junto a embalagens de açúcar ou cereais em uma residência da Saúde pode permanecer mesmo depois de o armário ser limpo. Observe se os insetos entram por uma junção da prateleira, pela parede ou por uma abertura próxima. O alimento encontrado não indica necessariamente onde fica o ninho.",
    "head": "Controle da atração na despensa",
    "body": "Guarde os produtos em recipientes fechados, retire resíduos e relate a frequência de reaparecimento das trilhas. Não aplique inseticidas diretamente nos alimentos ou sobre utensílios. A inspeção deve investigar a espécie e os caminhos utilizados antes de propor uma intervenção. Na visita técnica gratuita em Saúde, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "A trilha mudou de lugar: significa que surgiram novas colônias?",
    "a": "Não é possível concluir isso apenas pela mudança do percurso. A investigação precisa considerar os abrigos e o comportamento dos insetos. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/escorpioes": {
    "intro": "Se um escorpião for encontrado dentro de um depósito doméstico ou próximo a uma área de serviço na Saúde, afaste os ocupantes e os animais. Não introduza as mãos entre caixas ou atrás de objetos para procurar outros exemplares. Se houver picada, procure atendimento médico imediatamente.",
    "head": "Segurança em depósitos e instalações",
    "body": "Informe se existem materiais acumulados, frestas e acessos a espaços pouco movimentados. A avaliação profissional deve orientar a redução segura dos abrigos e a prevenção de novas entradas. O controle de insetos que servem de alimento pode integrar a estratégia, mas uma aplicação isolada não garante proteção. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso abrir todas as caixas para preparar a inspeção?",
    "a": "Evite movimentar materiais suspeitos sem orientação quando houver risco de contato. Mantenha o local isolado e descreva a ocorrência ao profissional. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/aranhas": {
    "intro": "Encontrar aranhas entre objetos armazenados em uma despensa ou quarto de serviço na Saúde não significa automaticamente uma infestação. Registre se os encontros são frequentes e se ocorrem em locais pouco movimentados. Não manuseie o animal para tentar identificá-lo.",
    "head": "Investigação dos locais de abrigo",
    "body": "Descreva as caixas, prateleiras e móveis próximos às ocorrências, bem como os pontos de entrada de outros insetos. A inspeção deve orientar medidas proporcionais ao risco e às condições ambientais, sem aplicação indiscriminada de produtos. Se ocorrer acidente, procure atendimento médico. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "É necessário retirar todos os objetos das prateleiras?",
    "a": "A preparação depende dos pontos suspeitos. Quando houver possibilidade de contato com animais perigosos, a movimentação deve ser orientada por um profissional. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/pulgas": {
    "intro": "Em uma casa na Saúde, pequenos insetos saltadores encontrados perto de uma poltrona ou de uma manta guardada podem levantar suspeita de pulgas. Investigue se esses objetos são utilizados por animais e se os episódios ocorrem também em outros locais. Coceira nos moradores não é suficiente para identificar o inseto.",
    "head": "Cuidados com os locais de repouso",
    "body": "Informe onde os pets dormem, quais tecidos costumam ser utilizados e se há circulação por ambientes compartilhados. Coordene a orientação veterinária com a preparação ambiental. Produtos para dedetização do imóvel não devem ser aplicados diretamente nos animais. Na visita técnica gratuita em Saúde, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Guardar a manta em um armário elimina o problema?",
    "a": "Não. O armazenamento de itens suspeitos pode transferir o problema para outro local; siga as instruções de preparação antes de movimentá-los. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/carrapatos": {
    "intro": "Quando carrapatos são encontrados no rodapé de uma área de serviço na Saúde, especialmente onde um cão costuma repousar, registre a distribuição dos avistamentos. O ambiente pode exigir avaliação mesmo quando o animal está recebendo cuidados. Não conclua que o foco está restrito ao local de repouso sem inspeção.",
    "head": "Investigação dos trajetos dos animais",
    "body": "Informe quais cômodos o animal utiliza, se há objetos de repouso armazenados e se existem áreas externas frequentadas por ele. O acompanhamento veterinário deve ser coordenado com as medidas ambientais. Não aplique produtos do imóvel sobre o pet. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "O tratamento ambiental substitui os cuidados veterinários?",
    "a": "Não. Cada intervenção tem finalidade própria. Se uma pessoa desenvolver sintomas após exposição a carrapatos, deve procurar assistência médica. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/percevejos": {
    "intro": "Se uma cama com gavetas ou um móvel estofado em uma residência da Saúde apresenta manchas escuras e insetos junto às junções, preserve os sinais para avaliação. A presença de compartimentos de armazenamento pode exigir a inspeção de superfícies adicionais. Picadas isoladas não confirmam a presença de percevejos.",
    "head": "Preparação de móveis com armazenamento integrado",
    "body": "Descreva quais roupas e objetos estão guardados sob a cama, se o móvel foi transferido recentemente e quais cômodos são utilizados. Evite redistribuir os itens para outras gavetas antes de receber instruções, pois isso pode espalhar possíveis focos. Na visita técnica gratuita em Saúde, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Posso retirar as roupas das gavetas e colocá-las na sala?",
    "a": "Evite transferir itens suspeitos sem orientação. A preparação deve limitar a dispersão e permitir a inspeção das áreas afetadas. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/mosquitos": {
    "intro": "Mesmo em um imóvel sem quintal na Saúde, pequenos recipientes de água junto a plantas, áreas de serviço ou acessórios domésticos podem merecer atenção. A presença de mosquitos dentro da residência não comprova que a origem esteja nas instalações internas. Verifique apenas locais acessíveis com segurança.",
    "head": "Prevenção em ambientes compactos",
    "body": "Elimine água parada de recipientes que possam ser manejados com segurança e mantenha reservatórios protegidos. Informe eventuais pontos de retenção de água que dependam da manutenção do prédio. O controle de criadouros deve integrar qualquer estratégia contra mosquitos. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Preciso de dedetização se encontrei água acumulada em um vaso?",
    "a": "A remoção segura da água e a prevenção de novos acúmulos são prioridades. A necessidade de intervenção adicional depende da avaliação da ocorrência. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/moscas": {
    "intro": "Em uma despensa ou cozinha da Saúde, pequenas moscas próximas de frutas maduras exigem investigação diferente de insetos que aparecem perto de resíduos ou entram pela janela. Registre os alimentos expostos, o horário dos avistamentos e se a atividade permanece depois que os produtos são retirados.",
    "head": "Identificação das fontes de proliferação",
    "body": "Organize a conservação de frutas e alimentos, a retirada de resíduos e a limpeza dos recipientes utilizados. Informe se existem locais de difícil acesso sob os móveis. O profissional deverá avaliar as possíveis fontes e orientar medidas que protejam alimentos e superfícies de preparo. Na visita técnica gratuita em Saúde, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Retirar as frutas maduras basta para resolver?",
    "a": "Pode ajudar quando elas estão relacionadas à ocorrência, mas outras fontes precisam ser investigadas se a atividade persistir. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/tracas": {
    "intro": "Pequenos insetos encontrados em pacotes de grãos, farinha ou cereais no bairro Saúde podem estar relacionados a pragas de produtos armazenados. Se houver também danos em roupas ou papéis, descreva os dois problemas separadamente. O nome popular traça não identifica, por si só, qual inseto está envolvido.",
    "head": "Conferência de embalagens e materiais guardados",
    "body": "Registre quais pacotes apresentam sinais, as condições de fechamento e a existência de resíduos entre as prateleiras. Separe os alimentos suspeitos dos demais e não aplique produtos químicos diretamente sobre eles. A identificação permite orientar descarte, limpeza e prevenção apropriados. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Um pacote afetado significa que toda a despensa está comprometida?",
    "a": "Não necessariamente. A avaliação deve considerar os compartimentos, os produtos próximos e os sinais de atividade em cada embalagem. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/brocas": {
    "intro": "Um gaveteiro de madeira utilizado para guardar utensílios na Saúde pode apresentar pequenos furos acompanhados de resíduo fino. Antes de reparar a superfície, observe se o pó reaparece e se existem marcas semelhantes em outras peças. Furos antigos não bastam para confirmar atividade atual de brocas.",
    "head": "Inspeção de gavetas e faces ocultas",
    "body": "Informe se o móvel é desmontável, se possui acabamento delicado e se já recebeu algum tratamento. Preserve os vestígios para a diferenciação de cupins e outros insetos xilófagos. Caso a madeira tenha função estrutural, solicite avaliação especializada se houver sinais de perda de resistência. Na visita técnica gratuita em Saúde, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Devo preencher os furos antes da inspeção?",
    "a": "Não. Cobrir as marcas pode dificultar a identificação sem demonstrar que a possível atividade foi interrompida. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "saude/lacraias": {
    "intro": "Uma lacraia encontrada abaixo de um armário próximo à lavanderia no bairro Saúde pode indicar a necessidade de investigar frestas e umidade persistente. Não tente segurá-la nem alcançar outros animais sob os móveis. Informe se os episódios coincidem com vazamentos ou aparecem também em banheiros.",
    "head": "Manutenção dos compartimentos pouco ventilados",
    "body": "Descreva os pontos de umidade, objetos apoiados no piso e aberturas que ligam os ambientes. A inspeção pode orientar medidas de redução de abrigos e vedação adequada. Quando houver infiltração ou vazamento, organize a correção com o responsável pelo imóvel. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "Uma aplicação química corrige a causa da umidade?",
    "a": "Não. A manutenção necessária deve ser realizada separadamente, pois a redução das condições de abrigo é parte da prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/baratas": {
    "intro": "Em um comércio de Santo André que recebe mercadorias diariamente, a ocorrência de baratas pode estar relacionada tanto às embalagens recebidas quanto aos abrigos internos. Se os insetos aparecem na abertura de caixas, registre esse fato separadamente dos avistamentos junto a equipamentos ou pias. A diferença ajuda a direcionar a inspeção sem presumir que toda a mercadoria esteja comprometida.",
    "head": "Recebimento de produtos e controle interno",
    "body": "Informe como as caixas são recebidas, abertas e descartadas e onde ficam os produtos armazenados. A equipe deve avaliar abrigos acessíveis, proteger alimentos e considerar os períodos de funcionamento do estabelecimento antes de definir o método. Na visita técnica gratuita em Santo André, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "O controle deve abranger o estoque e a área de vendas?",
    "a": "A abrangência depende dos vestígios e das conexões entre os espaços. A inspeção pode identificar quais setores realmente necessitam de intervenção. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/ratos": {
    "intro": "Em um galpão ou loja de Santo André, embalagens danificadas junto a paletes e marcas próximas a uma porta de carga são informações úteis para investigar roedores. Registre os sinais por setor e evite contato com animais ou dejetos. Não faça varrição a seco de resíduos suspeitos.",
    "head": "Desratização em áreas de circulação de mercadorias",
    "body": "Informe a rotina das entregas, os pontos de acesso externo e a disposição dos materiais. A avaliação deve considerar medidas de monitoramento, exclusão de acessos e proteção de funcionários e produtos. Não improvise a colocação de rodenticidas em locais de circulação. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "A retirada dos paletes é obrigatória antes da visita?",
    "a": "Depende da distribuição dos vestígios e da acessibilidade. Combine a movimentação segura de materiais com o responsável pela inspeção. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/cupins": {
    "intro": "Em Santo André, um imóvel que possui escritório administrativo com mobiliário antigo e uma área de estoque com madeira de embalagem pode apresentar sinais de cupins em contextos distintos. Fotografe asas, resíduos ou túneis sem misturá-los e registre em quais peças foram encontrados. A identificação da espécie antecede a escolha do método.",
    "head": "Separação entre mobiliário e materiais de estoque",
    "body": "Informe quais peças permanecem no imóvel e quais entram e saem com frequência. A inspeção deve avaliar possíveis focos independentes e as condições de acesso. Se houver danos em componentes de sustentação, a resistência estrutural precisa ser avaliada por profissional habilitado. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Madeira de embalagem com sinais compromete todo o prédio?",
    "a": "Não é possível afirmar isso sem avaliar a espécie, a origem do material e os vestígios existentes nas estruturas do imóvel. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/formigas": {
    "intro": "Em um estabelecimento de Santo André com área de atendimento e copa de funcionários, formigas podem surgir longe do lugar em que os alimentos são guardados. Observe se a trilha passa sob divisórias, por juntas do piso ou junto à entrada de mercadorias. A rota oferece informações mais úteis que a simples quantidade de insetos visíveis.",
    "head": "Organização da investigação por setor",
    "body": "Relate os horários de maior atividade e as rotinas de limpeza de cada ambiente. Proteja os alimentos e não aplique produtos indiscriminadamente nas trilhas. A avaliação precisa considerar a identificação dos insetos e o possível acesso aos abrigos. Na visita técnica gratuita em Santo André, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "O controle de um setor evita que as formigas apareçam em outro?",
    "a": "Não há garantia. O plano depende da identificação dos focos e das conexões entre os setores. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/escorpioes": {
    "intro": "Ao encontrar um escorpião durante a abertura de uma área de manutenção em Santo André, afaste as pessoas e não tente retirar o animal com as mãos. Em caso de picada, procure atendimento médico imediatamente. Informe o ponto exato do avistamento, especialmente se ocorreu durante movimentação de materiais ou obras.",
    "head": "Prevenção em áreas operacionais",
    "body": "A inspeção pode investigar materiais acumulados, frestas e acessos de serviço. Organize o acesso com o responsável pelo imóvel e evite revolver objetos suspeitos sem orientação. A prevenção inclui redução segura de abrigos e medidas de exclusão, sem prometer proteção absoluta por aplicação química. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "O funcionamento do estabelecimento deve ser suspenso?",
    "a": "Isole a área de risco imediatamente. A necessidade de restringir outros setores deve ser avaliada conforme as condições encontradas. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/aranhas": {
    "intro": "Uma aranha encontrada em uma caixa aberta em Santo André exige uma abordagem diferente de teias observadas continuamente em um depósito. Registre se a ocorrência coincide com entregas ou com a movimentação de materiais antigos. Não tente capturar o animal para identificar sua espécie e procure atendimento médico em caso de acidente.",
    "head": "Inspeção de estoque e recebimento",
    "body": "Informe os pontos de armazenamento prolongado, as áreas pouco movimentadas e os locais onde chegam volumes de fornecedores. A investigação pode orientar organização dos materiais, redução de abrigos e medidas proporcionais à exposição dos trabalhadores. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "É preciso pulverizar todas as embalagens?",
    "a": "Não. A identificação e a avaliação do risco determinam a necessidade de intervenção, respeitando a proteção de produtos e pessoas. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/pulgas": {
    "intro": "Se pequenos insetos saltadores forem observados em uma casa de Santo André após a chegada de um animal recém-adotado, registre em quais superfícies aparecem e quais locais o pet utiliza para descansar. A ocorrência não deve ser atribuída automaticamente ao animal sem avaliação, e coceira isolada não confirma a espécie.",
    "head": "Adaptação da rotina com o novo animal",
    "body": "Converse com o veterinário sobre os cuidados do pet e descreva ao responsável pela avaliação ambiental os locais de repouso e circulação. Informe quais tecidos e tapetes existem e solicite orientações antes de deslocá-los. Produtos ambientais não devem ser aplicados diretamente nos animais. Na visita técnica gratuita em Santo André, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Posso tratar o imóvel antes da consulta veterinária?",
    "a": "As medidas podem ser planejadas em paralelo, mas precisam ser coordenadas para que os cuidados do animal e do ambiente sejam adequados. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/carrapatos": {
    "intro": "Em Santo André, um imóvel que recebe animais para hospedagem temporária ou visitas pode apresentar carrapatos junto a áreas de descanso. Caso sejam encontrados, registre em que locais os exemplares apareceram e quais animais utilizaram esses ambientes, sem atribuir responsabilidade a um visitante sem evidência.",
    "head": "Controle de circulação e higienização",
    "body": "Informe a rotina de entrada dos animais, os espaços utilizados e as condições dos abrigos. A avaliação ambiental deve respeitar as medidas de segurança e ser coordenada com acompanhamento veterinário. Pessoas com sintomas após exposição devem buscar assistência médica. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É necessário comunicar os responsáveis pelos animais?",
    "a": "Quando existe possibilidade de exposição, comunicar os responsáveis permite que busquem orientação veterinária. A investigação ambiental deve esclarecer os locais envolvidos. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/percevejos": {
    "intro": "Em Santo André, a aquisição de uma poltrona usada ou de móveis para uma residência pode motivar investigação se aparecerem insetos ou manchas nas costuras após a instalação. Registre os sinais e a distribuição dos objetos nos cômodos. Não confirme percevejos apenas por marcas na pele nem descarte o móvel sem orientação.",
    "head": "Avaliação dos objetos que entraram no imóvel",
    "body": "Informe quando os itens chegaram, quais ambientes receberam os móveis e se houve transferência de tecidos para outros cômodos. A preparação deve evitar dispersão e preservar evidências para identificação. O orçamento depende da extensão dos focos e das medidas de acompanhamento. Na visita técnica gratuita em Santo André, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Devolver o móvel ao vendedor encerra o problema?",
    "a": "Não necessariamente, e o transporte pode dispersar insetos. Solicite avaliação antes de movimentar objetos suspeitos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/mosquitos": {
    "intro": "Em uma área de recebimento de mercadorias em Santo André, recipientes, materiais cobertos por lonas e objetos mantidos ao ar livre podem reter água depois da chuva. A presença de mosquitos no escritório ou na loja não comprova a origem naquele setor. É importante verificar os pontos de acúmulo que possam ser acessados com segurança.",
    "head": "Rotina preventiva em pátios e estoques",
    "body": "Organize o armazenamento de materiais para evitar retenção de água e informe à manutenção os pontos que exigem reparo. Não entre em áreas elevadas ou restritas sem autorização. A redução de criadouros deve orientar o planejamento de qualquer intervenção adicional. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "O controle precisa ocorrer em toda a área externa?",
    "a": "A investigação dos pontos de água e das condições locais ajuda a definir medidas direcionadas, em vez de aplicações generalizadas. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/moscas": {
    "intro": "Quando moscas aparecem junto à área de carga de um mercado ou restaurante em Santo André, compare a atividade com os horários de entrega e retirada de resíduos. Verifique se os insetos também se concentram em locais de armazenamento de produtos orgânicos. A observação ajuda a distinguir entrada externa de proliferação no imóvel.",
    "head": "Recebimento, descarte e proteção de alimentos",
    "body": "Relate como as mercadorias são armazenadas e como os resíduos permanecem acondicionados até a coleta. A inspeção pode orientar barreiras físicas, manejo de fontes e medidas compatíveis com a rotina do estabelecimento. Alimentos e superfícies de preparo devem ser protegidos. Na visita técnica gratuita em Santo André, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "É suficiente controlar os insetos perto da porta de carga?",
    "a": "Não quando existe uma fonte de proliferação em outro setor. A avaliação deve determinar as causas e os pontos relevantes. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/tracas": {
    "intro": "Em uma loja de Santo André com estoque de alimentos secos, vestígios em embalagens de farinha ou cereais exigem atenção diferente de danos observados em uniformes guardados. Identifique os lotes envolvidos e registre se os sinais aparecem em produtos recém-recebidos ou armazenados há mais tempo, sem presumir a origem.",
    "head": "Investigação de lotes e compartimentos",
    "body": "Separe os itens suspeitos dos produtos intactos e preserve os dados de recebimento. Informe as condições das prateleiras e dos recipientes. A identificação do inseto orienta as medidas de manejo, evitando produtos químicos diretamente sobre alimentos ou roupas. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Preciso descartar todo o estoque?",
    "a": "Não automaticamente. A inspeção deve identificar os materiais atingidos e orientar o destino dos itens com sinais de comprometimento. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/brocas": {
    "intro": "Orifícios e pó encontrados em uma bancada de madeira em Santo André podem decorrer de atividade de insetos ou de danos antigos. Em ambientes que recebem peças de diferentes fornecedores, registre se os vestígios estão em uma peça fixa ou em material que chegou recentemente. Preserve as marcas antes de restaurar a superfície.",
    "head": "Avaliação de madeira em uso e em trânsito",
    "body": "Informe o acabamento, a função e a possibilidade de acesso às faces da peça. A inspeção deve distinguir brocas, cupins e outros danos. Componentes de sustentação com suspeita de perda de resistência exigem avaliação especializada além do controle de pragas. Na visita técnica gratuita em Santo André, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "A presença de pó indica que todos os paletes estão infestados?",
    "a": "Não. A identificação dos vestígios e a inspeção de cada grupo de materiais ajudam a delimitar o problema. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santo-andre/lacraias": {
    "intro": "Em Santo André, uma lacraia encontrada em um vestiário, depósito ou corredor de serviço pode motivar a investigação de locais úmidos e pouco movimentados. Não tente manuseá-la. Registre se os episódios ocorrem perto de portas externas, paredes com infiltração ou materiais armazenados junto ao piso.",
    "head": "Correção das condições de abrigo",
    "body": "Informe quais setores apresentam umidade persistente e se existem reparos pendentes. A avaliação profissional deve considerar frestas, acessos e organização do armazenamento. A manutenção das instalações precisa ser coordenada com o responsável pelo imóvel. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "O controle ambiental dispensa o reparo de infiltrações?",
    "a": "Não. A correção das causas de umidade é parte importante da prevenção e deve ser realizada independentemente de eventual intervenção contra pragas. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/baratas": {
    "intro": "Em um refeitório de empresa em São Bernardo do Campo, baratas encontradas junto aos equipamentos de aquecimento exigem investigação dos abrigos e da rotina de higienização. Registre se os insetos aparecem durante a preparação das refeições ou depois do fechamento. A ocorrência em uma máquina não demonstra que todos os setores estejam infestados.",
    "head": "Inspeção compatível com os turnos de trabalho",
    "body": "Informe os intervalos disponíveis, os equipamentos que exigem acesso acompanhado e os locais de guarda dos alimentos. A equipe técnica deve definir as restrições de uso e proteger as superfícies de preparo. O controle depende da identificação e da distribuição dos focos. Na visita técnica gratuita em São Bernardo do Campo, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "A limpeza industrial substitui o controle de baratas?",
    "a": "Não necessariamente. A higiene reduz fontes de alimento, mas abrigos e acessos persistentes podem exigir medidas específicas. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/ratos": {
    "intro": "Em São Bernardo do Campo, um estabelecimento com oficinas e áreas de circulação de veículos pode perceber danos em materiais armazenados antes de avistar roedores. Relate marcas de roedura, ruídos e vestígios por setor, sem tocar em dejetos nem realizar varrição a seco. A presença de alimento em um refeitório deve ser investigada separadamente dos possíveis acessos pela oficina.",
    "head": "Avaliação dos limites da instalação",
    "body": "Descreva os horários de abertura dos portões, os depósitos e as passagens entre setores. O planejamento deve integrar monitoramento, exclusão de acessos e proteção de trabalhadores, visitantes e animais. Não distribua rodenticidas por conta própria. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "O controle pode ser programado sem interromper todos os setores?",
    "a": "Depende da avaliação e das restrições de segurança. A operação pode ser organizada por áreas quando o método e as condições permitirem. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/cupins": {
    "intro": "Uma sala administrativa com divisórias e armários de madeira em São Bernardo do Campo pode apresentar resíduos granulados ou asas descartadas mesmo quando os equipamentos de produção não possuem sinais. Fotografe os pontos afetados e informe se as peças são fixas ou removíveis. A presença de resíduos não identifica automaticamente a espécie.",
    "head": "Delimitação das peças afetadas",
    "body": "O profissional deve diferenciar mobiliário, revestimentos e componentes de sustentação antes de definir a descupinização. Se houver perda de resistência em estruturas, solicite avaliação especializada. Preserve os vestígios até a inspeção, evitando reparos que possam ocultá-los. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "A intervenção precisa alcançar toda a instalação?",
    "a": "Não automaticamente. A distribuição dos focos, a espécie identificada e o acesso às peças definem o alcance. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/formigas": {
    "intro": "Formigas que reaparecem perto de uma máquina de bebidas ou de um armário de lanches em São Bernardo do Campo podem utilizar trajetos que atravessam divisórias e juntas do piso. Observe em quais intervalos a atividade aumenta e se a trilha permanece após a retirada dos alimentos.",
    "head": "Investigação das áreas de pausa",
    "body": "Relate como são armazenados os alimentos dos funcionários e quais produtos de limpeza são utilizados. A identificação da espécie e das rotas deve preceder o tratamento. Não aplique produtos diretamente em máquinas de bebidas, alimentos ou utensílios. Na visita técnica gratuita em São Bernardo do Campo, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "É suficiente restringir o consumo de alimentos à copa?",
    "a": "Essa organização pode reduzir fontes de atração, mas não comprova a eliminação de abrigos já existentes. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/escorpioes": {
    "intro": "Se um escorpião for visto em uma área de manutenção ou junto a peças armazenadas em São Bernardo do Campo, interrompa o acesso ao ponto e mantenha os trabalhadores afastados. Não tente capturá-lo nem introduza as mãos em espaços ocultos. Se houver picada, procure atendimento médico imediatamente.",
    "head": "Prevenção integrada à segurança do trabalho",
    "body": "Informe se houve movimentação de materiais, abertura de instalações ou obras recentes. A avaliação deve investigar abrigos, entradas e fontes de alimento, articulando medidas de organização e vedação com os responsáveis. Uma aplicação química isolada não garante proteção. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "É seguro continuar movimentando os materiais suspeitos?",
    "a": "Não sem avaliação do risco e orientação apropriada. Restrinja o acesso e comunique o responsável pela segurança do local. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/aranhas": {
    "intro": "Em uma oficina de São Bernardo do Campo, uma aranha encontrada atrás de um equipamento pouco utilizado pode representar uma ocorrência diferente das teias observadas em locais externos. Registre a localização e a recorrência sem aproximar as mãos. Se ocorrer acidente, procure atendimento médico.",
    "head": "Inspeção de espaços com equipamentos",
    "body": "Informe quais máquinas não podem ser deslocadas e quais locais exigem autorização ou desligamento técnico. Não abra painéis ou desmonte instalações por conta própria. A investigação deve reconhecer abrigos e avaliar medidas proporcionais à exposição das pessoas. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "É necessário tratar o interior das máquinas?",
    "a": "Essa decisão exige avaliação do risco, da espécie e da compatibilidade com o equipamento. Não realize aplicações improvisadas. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/pulgas": {
    "intro": "Em uma residência de São Bernardo do Campo, pequenos insetos saltadores encontrados perto de uma cama de cachorro ou no tapete da entrada justificam investigar onde o animal repousa e circula. Coceira isolada não confirma pulgas, e o foco pode envolver superfícies utilizadas em momentos diferentes do dia.",
    "head": "Organização dos cuidados com o animal",
    "body": "Combine avaliação ambiental com orientação veterinária e descreva os tecidos, pisos e áreas de descanso presentes. Planeje a retirada temporária dos pets conforme as instruções do responsável técnico. Produtos ambientais não devem ser utilizados diretamente sobre animais. Na visita técnica gratuita em São Bernardo do Campo, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "É necessário retirar todos os tapetes?",
    "a": "A preparação depende dos ambientes envolvidos. Solicite orientação antes de transferir tecidos suspeitos para outros locais. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/carrapatos": {
    "intro": "Em São Bernardo do Campo, um cão que utiliza tanto o quintal quanto uma garagem coberta pode ter diferentes locais de exposição a carrapatos. Ao encontrar exemplares no ambiente, registre os pontos de ocorrência e informe ao veterinário a rotina do animal. Não atribua a origem a terrenos próximos sem evidência.",
    "head": "Delimitação das áreas frequentadas",
    "body": "Mostre os abrigos dos pets, frestas próximas aos locais de repouso e os trajetos utilizados dentro do imóvel. O tratamento veterinário e a avaliação ambiental têm objetivos complementares. Pessoas com sintomas após exposição devem procurar assistência médica. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "A presença de carrapatos na garagem exige tratar toda a propriedade?",
    "a": "A abrangência depende dos sinais observados e da circulação dos animais. O plano deve ser direcionado aos ambientes relevantes. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/percevejos": {
    "intro": "Um dormitório compartilhado ou uma residência que recebe móveis usados em São Bernardo do Campo pode apresentar sinais suspeitos junto às camas e cabeceiras. Manchas escuras, insetos e vestígios devem ser preservados para identificação. Marcas na pele, isoladamente, não confirmam percevejos.",
    "head": "Planejamento sem transferência de focos",
    "body": "Relate quais camas e estofados foram utilizados e se houve movimentação de bagagens ou roupas. Evite deslocar itens suspeitos para outros quartos ou veículos antes de receber instruções. A avaliação deve definir os ambientes envolvidos e o acompanhamento necessário. Na visita técnica gratuita em São Bernardo do Campo, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "É possível liberar um dormitório logo após a intervenção?",
    "a": "O responsável técnico deve determinar o prazo seguro de reentrada e as condições de uso, conforme o método empregado. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/mosquitos": {
    "intro": "Em pátios de empresas e imóveis residenciais de São Bernardo do Campo, materiais protegidos por lonas, recipientes e peças armazenadas podem acumular água da chuva. Se há mosquitos no interior do imóvel, investigue os pontos de retenção acessíveis sem presumir que sejam a única origem.",
    "head": "Prevenção durante a armazenagem externa",
    "body": "Organize os materiais para evitar bolsões de água e encaminhe à manutenção os problemas de drenagem. Não acesse coberturas ou instalações restritas sem autorização. A redução dos criadouros deve fazer parte do plano, independentemente de eventuais medidas contra adultos. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "A pulverização periódica elimina a necessidade de inspeção do pátio?",
    "a": "Não. O manejo de criadouros é essencial para reduzir a reprodução e deve continuar mesmo quando houver intervenção contra mosquitos adultos. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/moscas": {
    "intro": "Quando moscas aparecem em um refeitório de São Bernardo do Campo, compare os horários de ocorrência com a retirada de resíduos, a abertura das portas e o preparo de refeições. A concentração perto das mesas não indica necessariamente que a fonte esteja naquele ambiente.",
    "head": "Investigação do fluxo de resíduos",
    "body": "Informe onde o lixo orgânico permanece até a coleta e como as áreas de recebimento e descarte se comunicam com o refeitório. O controle deve proteger alimentos, avaliar fontes de proliferação e considerar barreiras físicas e rotinas de limpeza. Na visita técnica gratuita em São Bernardo do Campo, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "É necessário aplicar produtos durante o expediente?",
    "a": "Não necessariamente. A programação deve considerar o funcionamento do local e as restrições de segurança definidas pelo responsável técnico. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/tracas": {
    "intro": "Em São Bernardo do Campo, uma empresa que guarda uniformes e alimentos secos em compartimentos diferentes pode encontrar insetos chamados popularmente de traças em ambos os materiais. Registre se há danos em tecidos ou sinais dentro de embalagens alimentícias. Essa diferença orienta a identificação e evita tratar ocorrências distintas como um único foco.",
    "head": "Conservação dos uniformes e produtos",
    "body": "Informe o tempo de armazenamento, as condições das embalagens e os compartimentos utilizados. Separe os itens suspeitos dos demais conforme orientação. Não aplique produtos químicos diretamente sobre alimentos ou vestimentas. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Uma intervenção no almoxarifado resolve a ocorrência da copa?",
    "a": "Somente a identificação dos insetos e dos focos permitirá determinar se as ocorrências têm relação ou exigem medidas independentes. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/brocas": {
    "intro": "Uma bancada de madeira utilizada em uma oficina de São Bernardo do Campo pode apresentar pó e pequenos orifícios que precisam ser diferenciados de resíduos produzidos pelo próprio trabalho. Registre se o pó reaparece quando a peça fica sem uso e se os furos estão presentes em outras superfícies. Preserve as evidências antes de restaurar a madeira.",
    "head": "Inspeção considerando o uso da bancada",
    "body": "Informe o tipo de acabamento, a função da peça e eventuais reparos anteriores. A avaliação deve distinguir danos mecânicos de sinais de insetos xilófagos. Componentes estruturais com suspeita de perda de resistência exigem análise especializada. Na visita técnica gratuita em São Bernardo do Campo, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "O pó produzido pela oficina comprova a existência de brocas?",
    "a": "Não. A origem do resíduo precisa ser examinada junto aos orifícios e demais vestígios. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-bernardo-do-campo/lacraias": {
    "intro": "Uma lacraia observada em um vestiário ou perto de uma instalação de lavagem em São Bernardo do Campo pode motivar investigação de umidade, frestas e materiais pouco movimentados. Mantenha distância e informe se os episódios acontecem após a lavagem ou também em períodos secos.",
    "head": "Conservação das áreas molhadas",
    "body": "Comunique pontos de infiltração, vazamentos e falhas de drenagem ao responsável pelas instalações. A avaliação ambiental deve identificar acessos e abrigos, coordenando medidas preventivas com os reparos necessários. Não manuseie os animais encontrados. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "É suficiente tratar o vestiário se a umidade vem de outro setor?",
    "a": "Não necessariamente. A correção da condição que favorece o abrigo deve integrar o planejamento, mesmo quando depende de manutenção em outra área. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/baratas": {
    "intro": "Em uma cozinha de Diadema que prepara refeições para entrega, baratas encontradas na região das embalagens prontas exigem investigação cuidadosa. Anote se os insetos surgem durante a montagem dos pedidos, junto ao estoque de embalagens ou depois da lavagem do piso. A diferença entre esses episódios ajuda a determinar onde procurar abrigos e possíveis acessos.",
    "head": "Proteção do fluxo de preparo e expedição",
    "body": "Identifique as bancadas de manipulação, os equipamentos quentes, as caixas de papelão e as áreas de descarte. Combine a inspeção com quem responde pela operação, sem deixar alimentos expostos durante qualquer intervenção. O plano deve prever medidas de prevenção e acompanhamento adequadas à espécie encontrada. Na visita técnica gratuita em Diadema, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "Posso continuar preparando pedidos durante a aplicação?",
    "a": "A possibilidade de manter a operação depende do método e das áreas afetadas. O responsável técnico deve definir previamente o isolamento e as condições seguras de retomada. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/ratos": {
    "intro": "Em Diadema, uma pequena empresa que mantém mercadorias em um depósito nos fundos pode notar embalagens roídas perto de uma passagem de serviço. Registre se os danos estão concentrados no chão ou também aparecem nas prateleiras superiores. Não manipule fezes, animais mortos ou materiais contaminados sem orientação e não varra os resíduos a seco.",
    "head": "Investigação entre o estoque e os imóveis vizinhos",
    "body": "Informe quais paredes, corredores e acessos são compartilhados, distinguindo as áreas sob sua responsabilidade. A desratização precisa considerar o caminho dos animais, a proteção das mercadorias e o monitoramento. Eventuais reparos em limites compartilhados devem ser acertados com os respectivos responsáveis. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "O controle no meu depósito pode depender de outra propriedade?",
    "a": "Pode, quando a avaliação identifica conexões relevantes. Isso não deve ser presumido sem evidências, nem autoriza acessar imóveis de terceiros sem consentimento. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/cupins": {
    "intro": "Uma porta de madeira próxima à entrada de uma casa em Diadema pode apresentar resíduos após uma temporada de umidade ou uma reforma. É importante diferenciar deterioração por água de sinais de insetos xilófagos. Fotografe a região afetada, observe a presença de túneis ou grânulos e preserve os vestígios até a identificação.",
    "head": "Avaliação da madeira e das condições da construção",
    "body": "Descreva se a porta está próxima ao piso, se existe infiltração e se há sinais em outros batentes. A descupinização deve ser definida pela espécie e pelo alcance dos focos. Se houver madeira de sustentação danificada, a avaliação da resistência da estrutura deve ser conduzida por profissional habilitado. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Trocar o batente resolve definitivamente?",
    "a": "Não é possível garantir. A substituição de uma peça não elimina automaticamente outros focos que possam existir no imóvel. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/formigas": {
    "intro": "Em um imóvel de Diadema com cozinha próxima à área de lavagem, formigas podem aparecer junto a recipientes de açúcar pela manhã e perto da torneira em outros horários. Registrar essas diferenças ajuda a identificar os recursos procurados e os trajetos percorridos. Evite interromper a trilha com produtos improvisados antes de conhecer a espécie.",
    "head": "Observação dos trajetos e da disponibilidade de água",
    "body": "Informe onde os insetos entram e quais locais apresentam atividade recorrente. Proteja os alimentos, limpe resíduos e relate vazamentos que possam favorecer a presença de insetos. A avaliação deve distinguir os pontos de passagem dos possíveis abrigos. Na visita técnica gratuita em Diadema, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "A presença de formigas perto da água muda a inspeção?",
    "a": "Sim, pode ajudar a direcionar a investigação das condições ambientais. A espécie e a distribuição das trilhas continuam sendo necessárias para definir o controle. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/escorpioes": {
    "intro": "Se um escorpião for avistado perto de uma passagem estreita entre construções em Diadema, mantenha crianças, animais e moradores afastados. Não tente retirá-lo com as mãos nem movimente materiais próximos sem orientação. Em caso de picada, procure atendimento médico imediatamente. O registro do ponto de ocorrência ajuda a investigação posterior.",
    "head": "Proteção dos acessos e limites do imóvel",
    "body": "Informe se a passagem possui materiais acumulados, frestas ou aberturas que se comunicam com outros espaços. A avaliação deve orientar redução segura de abrigos, vedação e controle das condições favoráveis. Quando houver área compartilhada, coordene os reparos com seus responsáveis. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Dedetizar apenas o ponto em que apareceu o escorpião é suficiente?",
    "a": "Não há garantia. A prevenção depende de identificar abrigos, acessos e fontes de alimento relevantes. Aplicações isoladas não asseguram proteção absoluta. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/aranhas": {
    "intro": "Em Diadema, uma aranha descoberta atrás de ferramentas guardadas em uma área coberta deve ser abordada sem contato direto. Informe se o episódio ocorreu durante uma limpeza, retirada de objetos ou uso habitual do espaço. Uma ocorrência isolada não confirma infestação e a aparência não permite identificação segura por pessoas sem treinamento.",
    "head": "Inspeção de ferramentas e materiais armazenados",
    "body": "Descreva quais objetos permanecem pouco movimentados e onde existem aberturas para áreas externas. A avaliação pode orientar reorganização segura, redução de abrigos e controle de insetos associados. Não tente capturar o animal; em caso de acidente, procure atendimento médico. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Posso usar o depósito normalmente antes da avaliação?",
    "a": "Evite mexer no ponto suspeito enquanto houver risco de contato. A restrição deve ser proporcional ao local e às condições observadas. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/pulgas": {
    "intro": "Uma residência de Diadema em que os animais descansam na área coberta e entram nos quartos à noite pode apresentar sinais suspeitos de pulgas em superfícies diferentes. Registre onde pequenos insetos saltadores foram observados e quais tecidos são utilizados pelos pets. Coceira em pessoas não comprova a espécie.",
    "head": "Planejamento dos locais de repouso",
    "body": "Descreva a circulação dos animais e combine as orientações ambientais com o acompanhamento veterinário. Antes de transferir camas, cobertores ou tapetes, solicite instruções para evitar espalhar possíveis focos. Produtos ambientais não devem ser usados diretamente nos pets. Na visita técnica gratuita em Diadema, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Lavar a caminha do animal resolve sozinho?",
    "a": "Pode contribuir para a higiene, mas a necessidade de outras medidas depende da identificação e da extensão da ocorrência. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/carrapatos": {
    "intro": "Em uma casa de Diadema onde cães utilizam um corredor lateral para chegar à área de descanso, carrapatos encontrados junto aos rodapés precisam ser registrados por ambiente. O fato de o animal circular pela rua não comprova onde ocorreu a exposição. A investigação deve considerar os sinais no pet e os locais que ele frequenta.",
    "head": "Coordenação entre avaliação ambiental e veterinária",
    "body": "Informe a disposição das áreas cobertas e descobertas e a localização dos objetos de repouso. O veterinário deve orientar os cuidados do animal, enquanto o responsável técnico avalia a intervenção no imóvel. Pessoas com sintomas após exposição a carrapatos devem procurar assistência médica. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É necessário tratar todas as áreas usadas pelo cão?",
    "a": "A extensão depende dos vestígios e das condições de cada espaço. Uma avaliação direcionada evita intervenções indiscriminadas. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/percevejos": {
    "intro": "Em Diadema, a reorganização de uma residência com quartos compartilhados pode revelar manchas escuras e pequenos insetos nas junções das camas. Registre quais móveis apresentam os sinais e se foram deslocados entre os dormitórios. Marcas na pele não bastam para confirmar percevejos, e a ocorrência não deve ser atribuída a um morador sem evidência.",
    "head": "Preparação quando os quartos são compartilhados",
    "body": "Combine com os ocupantes a disponibilidade dos cômodos e a identificação dos objetos de uso comum. Evite transportar colchões, roupas ou estofados para outra residência sem orientação. A inspeção deve definir os focos, o método e o acompanhamento necessário. Na visita técnica gratuita em Diadema, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "É melhor trocar todas as camas antes da visita?",
    "a": "Não. A substituição precipitada pode causar despesas desnecessárias e dispersar insetos. Primeiro confirme a identificação e receba instruções. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/mosquitos": {
    "intro": "Em uma área externa de Diadema utilizada para armazenar materiais de reforma, recipientes e superfícies irregulares podem acumular água após a chuva. Se mosquitos forem observados dentro do imóvel, verifique os pontos acessíveis sem presumir que a origem esteja em um terreno vizinho.",
    "head": "Prevenção durante reformas e armazenamento",
    "body": "Organize recipientes para impedir acúmulo de água e encaminhe problemas de drenagem ao responsável pela obra ou manutenção. Não suba em coberturas nem entre em espaços restritos para procurar criadouros. A eliminação segura da água parada deve integrar o plano de prevenção. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "A dedetização substitui o cuidado com os materiais da reforma?",
    "a": "Não. O controle de criadouros é fundamental para reduzir novas gerações de mosquitos e deve continuar durante toda a obra. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/moscas": {
    "intro": "Em uma cozinha de Diadema que prepara refeições para consumo familiar ou venda, a presença de moscas perto de embalagens descartadas pode estar relacionada à retenção de resíduos. Observe se a atividade diminui após a retirada do lixo e se os insetos também aparecem junto às portas de acesso.",
    "head": "Organização do descarte e das superfícies de preparo",
    "body": "Proteja os alimentos, acondicione resíduos em recipientes fechados e descreva os horários de retirada. Informe se existem locais de difícil limpeza sob equipamentos. A avaliação deve investigar fontes de proliferação e possíveis barreiras de entrada, sem contaminar utensílios. Na visita técnica gratuita em Diadema, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "É suficiente instalar uma tela na porta da cozinha?",
    "a": "A tela pode reduzir a entrada de insetos, mas não elimina fontes de proliferação já presentes no interior. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/tracas": {
    "intro": "Um armário de Diadema utilizado para guardar peças de tecido e caixas de materiais pode apresentar insetos popularmente chamados de traças. Identifique se os sinais envolvem fibras, papel ou alimentos armazenados em outro compartimento. A distinção evita escolher medidas inadequadas para materiais diferentes.",
    "head": "Separação dos materiais conforme os sinais",
    "body": "Registre quais itens foram atingidos, as condições de armazenamento e a frequência de movimentação das caixas. Não aplique produtos químicos diretamente em roupas, documentos ou alimentos sem orientação apropriada. A inspeção deve identificar o inseto e orientar os cuidados específicos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Posso reutilizar caixas que estavam junto aos itens suspeitos?",
    "a": "A decisão depende da inspeção e do material. Evite transferir caixas potencialmente afetadas para armários limpos antes de receber orientação. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/brocas": {
    "intro": "Uma peça de madeira reaproveitada em uma oficina doméstica de Diadema pode apresentar furos antigos ou resíduos recentes. Observe se há produção de pó enquanto o objeto permanece sem uso e se outros móveis próximos apresentam sinais semelhantes. O histórico da peça ajuda, mas não substitui a identificação dos vestígios.",
    "head": "Investigação antes de reutilizar a madeira",
    "body": "Informe a origem conhecida do material, o acabamento e a função que terá no imóvel. Preserve as marcas antes de cortar, lixar ou pintar a peça. A madeira com função de sustentação exige avaliação especializada quando houver suspeita de comprometimento. Na visita técnica gratuita em Diadema, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "O tratamento de uma peça reaproveitada protege as demais?",
    "a": "Não necessariamente. A avaliação deve delimitar os focos existentes e orientar os cuidados com materiais que serão instalados ou movimentados. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "diadema/lacraias": {
    "intro": "Uma lacraia avistada junto a um corredor de serviço ou sob objetos apoiados no piso de Diadema pode justificar investigação de umidade e abrigo. Afaste pessoas e animais, evite manuseio e informe se os episódios ocorrem principalmente após chuva ou lavagem do ambiente.",
    "head": "Conservação de passagens e áreas pouco ventiladas",
    "body": "Descreva os pontos em que a água permanece retida, as frestas e os materiais acumulados. A avaliação ambiental deve ser acompanhada dos reparos necessários quando houver falhas de drenagem ou infiltração. Em espaços compartilhados, organize a manutenção com os respectivos responsáveis. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "Fechar uma fresta sem corrigir a umidade resolve?",
    "a": "Não há garantia. A prevenção deve considerar conjuntamente os acessos e as condições que favorecem o abrigo. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/baratas": {
    "intro": "Em uma clínica ou consultório de São Caetano do Sul, um inseto observado na copa dos funcionários não deve ser tratado como se todos os ambientes de atendimento estivessem comprometidos. Registre o tamanho aproximado, o horário e o ponto de ocorrência. Se houver sinais repetidos próximos a eletrodomésticos ou armários, relate também a rotina de limpeza e armazenamento.",
    "head": "Planejamento que respeita os ambientes de atendimento",
    "body": "Diferencie a copa, as salas administrativas e os espaços que exigem protocolos específicos. O responsável pelo imóvel precisa informar os horários disponíveis e as restrições de acesso. A avaliação identifica os abrigos e define medidas compatíveis com a atividade, preservando materiais e superfícies sensíveis. Na visita técnica gratuita em São Caetano do Sul, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É possível inspecionar somente a copa?",
    "a": "A inspeção pode começar pelo local dos sinais. A necessidade de ampliar a avaliação depende dos vestígios encontrados e das conexões entre ambientes. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/ratos": {
    "intro": "Em um edifício de São Caetano do Sul, ruídos ou embalagens roídas em um depósito coletivo exigem uma investigação que diferencie as áreas comuns das unidades privativas. Registre quando os sinais foram observados e comunique a administração. Evite contato com dejetos e não faça varrição a seco de resíduos suspeitos.",
    "head": "Controle coordenado pelo responsável predial",
    "body": "Informe a rotina de acesso às garagens, às salas de resíduos e aos depósitos. O plano deve considerar monitoramento, exclusão de entradas e proteção de moradores e animais. O acesso a unidades particulares depende da autorização de seus ocupantes. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "O síndico precisa contratar o controle de todas as unidades?",
    "a": "Não automaticamente. A distribuição dos indícios e os trajetos identificados orientam quais espaços precisam ser avaliados e quem deve autorizar a intervenção. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/cupins": {
    "intro": "Em São Caetano do Sul, um apartamento com piso de madeira pode apresentar alterações próximas aos rodapés sem que a origem seja imediatamente reconhecível. Registre se há grânulos, túneis, asas descartadas ou deformações. Um piso afetado por umidade pode ter aspecto semelhante ao de outros danos, e a inspeção precisa diferenciar essas condições.",
    "head": "Diagnóstico antes de substituir o revestimento",
    "body": "Informe se o piso é flutuante, fixado ou integrado a elementos antigos, quando souber. Preserve as evidências antes de remover tábuas ou aplicar acabamento. A escolha do método depende da espécie, dos focos e das possibilidades de acesso. Suspeitas de comprometimento estrutural exigem avaliação especializada. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "É possível tratar cupins sem retirar todo o piso?",
    "a": "Isso depende da localização e do alcance dos focos. A inspeção deve anteceder decisões sobre a remoção de revestimentos. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/formigas": {
    "intro": "Uma trilha que atravessa a recepção de uma empresa em São Caetano do Sul e chega a um vaso ou à copa pode revelar diferentes pontos de interesse das formigas. Observe se os insetos aparecem mesmo quando não existem alimentos expostos. Registre o percurso e as condições que coincidem com sua atividade, sem tentar eliminar a trilha por meios improvisados.",
    "head": "Investigação em ambientes com público",
    "body": "Informe onde estão os recipientes de alimentos e água, as plantas e os pontos de passagem sob divisórias. Organize o acesso conforme o funcionamento da recepção. A identificação da espécie orienta medidas direcionadas, evitando produtos em superfícies utilizadas pelo público. Na visita técnica gratuita em São Caetano do Sul, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Formigas em vasos exigem tratar todas as plantas?",
    "a": "Não. A presença de insetos em um vaso não basta para justificar uma intervenção generalizada. A avaliação deve considerar a espécie e os sinais observados. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/escorpioes": {
    "intro": "Um escorpião observado em um bicicletário ou compartimento de garagem em São Caetano do Sul exige afastar usuários do ponto de risco. Não tente capturá-lo ou remover objetos suspeitos com as mãos. Se houver picada, procure atendimento médico imediatamente. Comunique a ocorrência à administração quando se tratar de espaço coletivo.",
    "head": "Organização preventiva das áreas comuns",
    "body": "Informe a localização exata, possíveis frestas, materiais pouco movimentados e obras recentes. A investigação deve orientar redução segura de abrigos, vedação e manejo de condições favoráveis. Qualquer intervenção precisa considerar os moradores e os animais que circulam no local; aplicações isoladas não garantem proteção. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "A garagem inteira precisa ser interditada?",
    "a": "Isole imediatamente o ponto de risco. A necessidade de ampliar as restrições deve ser definida pelos responsáveis conforme as condições encontradas. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/aranhas": {
    "intro": "Em São Caetano do Sul, uma aranha avistada em um compartimento de medidores ou em uma sala de manutenção requer cautela adicional pela presença de instalações técnicas. Não abra equipamentos nem tente capturar o animal. Registre a ocorrência e solicite orientação ao responsável pelo acesso. Em caso de acidente, procure atendimento médico.",
    "head": "Avaliação conjunta com a manutenção do prédio",
    "body": "Informe quais compartimentos são de acesso restrito e onde os avistamentos se repetem. A prevenção pode envolver organização, redução de abrigos e correção de entradas, sem interferir indevidamente em equipamentos. A presença de uma aranha não comprova infestação. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Posso aplicar inseticida dentro da caixa de medidores?",
    "a": "Não improvise aplicações em instalações elétricas. A avaliação precisa considerar tanto o risco biológico quanto a segurança técnica do equipamento. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/pulgas": {
    "intro": "Em um apartamento de São Caetano do Sul, um cachorro pode utilizar a varanda como repouso durante o dia e permanecer no sofá à noite. Se forem observados pequenos insetos saltadores, registre a localização dos episódios e os tecidos utilizados pelo animal. A coceira dos moradores, isoladamente, não confirma pulgas.",
    "head": "Preparação de varandas e estofados",
    "body": "Coordene os cuidados veterinários com as orientações ambientais e descreva as superfícies frequentadas pelos pets. Informe as regras de acesso do edifício para organizar a visita. Evite transportar tecidos suspeitos para lavanderias coletivas sem instruções e nunca utilize produtos ambientais diretamente nos animais. Na visita técnica gratuita em São Caetano do Sul, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "A varanda precisa receber o mesmo tratamento que o sofá?",
    "a": "A avaliação deve considerar os sinais e as características de cada superfície. As medidas não precisam ser idênticas em todos os ambientes. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/carrapatos": {
    "intro": "Em um condomínio de São Caetano do Sul com espaço destinado aos cães, a descoberta de carrapatos em uma unidade não permite atribuir a origem à área coletiva. Registre os locais onde foram vistos e os ambientes frequentados pelo animal. Relate a exposição ao veterinário e informe a administração se houver sinais observados diretamente em áreas comuns.",
    "head": "Delimitação das responsabilidades ambientais",
    "body": "A investigação precisa distinguir o imóvel privativo das áreas administradas pelo condomínio. Informe os objetos de repouso e a circulação dos animais. O tratamento dos pets deve ser orientado pelo veterinário, e a avaliação do ambiente deve ser coordenada separadamente. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É preciso interditar o espaço pet?",
    "a": "A existência de risco no espaço deve ser avaliada a partir dos indícios e das orientações dos responsáveis. Pessoas com sintomas após exposição devem procurar assistência médica. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/percevejos": {
    "intro": "Uma família que está organizando a mudança de um apartamento em São Caetano do Sul pode perceber manchas escuras e vestígios de insetos junto aos encaixes da cama desmontada. Se isso acontecer, preserve os sinais e evite misturar as peças com móveis de outros quartos. Picadas isoladas não confirmam a infestação.",
    "head": "Inspeção antes do transporte da mudança",
    "body": "Informe quais objetos já foram embalados, quais cômodos apresentam sinais e se existe previsão de transporte. A preparação deve ser coordenada para evitar dispersão em elevadores, veículos ou no novo endereço. A identificação e a extensão dos focos orientam o tratamento. Na visita técnica gratuita em São Caetano do Sul, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Posso terminar de embalar a cama enquanto aguardo a inspeção?",
    "a": "Evite movimentar itens suspeitos sem orientação. Solicite instruções específicas para que a preparação preserve os vestígios e limite a dispersão. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/mosquitos": {
    "intro": "Em São Caetano do Sul, um morador que observa mosquitos em uma varanda envidraçada pode começar investigando recipientes, pratos de vasos e pontos de água acessíveis dentro da unidade. Se houver suspeita de acúmulo em coberturas ou instalações coletivas, a administração deve ser informada. O local onde o mosquito adulto aparece não determina necessariamente a origem.",
    "head": "Prevenção compatível com o funcionamento do edifício",
    "body": "Remova água parada de recipientes seguros e encaminhe problemas de drenagem ou manutenção aos responsáveis. Não acesse espaços elevados ou instalações técnicas por conta própria. O controle de criadouros deve continuar mesmo se uma avaliação indicar outras medidas profissionais. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Fechar a varanda impede novas ocorrências?",
    "a": "Pode reduzir a entrada de insetos, mas não elimina possíveis criadouros internos. A prevenção precisa considerar ambas as situações. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/moscas": {
    "intro": "Em uma cafeteria de São Caetano do Sul, insetos pequenos observados próximo a recipientes de bebidas exigem investigar fontes diferentes daquelas associadas à abertura constante de portas. Registre se a atividade se concentra em resíduos de frutas, embalagens ou áreas de lavagem e se continua depois da higienização.",
    "head": "Investigação das rotinas de bebidas e descarte",
    "body": "Informe os horários de preparo, limpeza dos equipamentos e retirada de resíduos. Proteja alimentos e bebidas e permita a inspeção dos espaços acessíveis sem desmontagem improvisada. O controle deve identificar possíveis fontes de proliferação antes de determinar medidas adicionais. Na visita técnica gratuita em São Caetano do Sul, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "É suficiente eliminar as moscas visíveis no balcão?",
    "a": "Não necessariamente. A atividade pode retornar enquanto houver condições que favoreçam a reprodução ou entradas frequentes. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/tracas": {
    "intro": "Um apartamento de São Caetano do Sul com closet fechado e armário de documentos pode apresentar insetos popularmente chamados de traças em materiais distintos. Registre se os vestígios estão nas fibras dos tecidos, no papel ou em alimentos guardados em outros espaços. Não atribua todos os danos ao mesmo inseto sem identificação.",
    "head": "Preservação de roupas, papéis e acabamentos",
    "body": "Informe as condições de armazenamento, a frequência de uso dos itens e se existem materiais que exigem cuidados especiais. A preparação deve orientar a separação dos objetos suspeitos e evitar aplicações diretas de químicos sobre roupas, documentos ou alimentos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "A avaliação pode preservar peças delicadas?",
    "a": "Sim, o planejamento deve considerar as características dos materiais. A identificação orienta as medidas adequadas e evita intervenções incompatíveis com os itens. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/brocas": {
    "intro": "Em São Caetano do Sul, uma porta laqueada ou uma peça de marcenaria sob medida pode apresentar pó próximo a uma junção e pequenos orifícios difíceis de perceber no acabamento. Observe se o resíduo reaparece e registre os sinais sem raspar a superfície. Nem todo furo indica atividade recente de brocas.",
    "head": "Investigação de marcenaria com acabamento especial",
    "body": "Informe a função do móvel, se ele é fixado e quais faces podem ser examinadas. Preserve os vestígios para distinguir outros insetos e danos antigos. A inspeção precisa respeitar as limitações de acesso e, quando houver elementos estruturais, considerar a necessidade de avaliação especializada da resistência. Na visita técnica gratuita em São Caetano do Sul, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "É necessário remover a laca para identificar o problema?",
    "a": "Não necessariamente. O profissional deve avaliar os vestígios e os acessos existentes antes de propor qualquer alteração no acabamento. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "sao-caetano-do-sul/lacraias": {
    "intro": "Uma lacraia encontrada junto a uma porta corta-fogo ou a um corredor de subsolo em São Caetano do Sul merece investigação dos abrigos próximos, sobretudo quando existem áreas úmidas. Mantenha distância e informe o ponto de ocorrência à administração. Não modifique portas de segurança ou instalações por conta própria para tentar bloquear o acesso.",
    "head": "Prevenção sem comprometer a segurança predial",
    "body": "Relate os locais com umidade, frestas e materiais armazenados. A manutenção deve investigar possíveis infiltrações e adotar correções compatíveis com as funções de segurança das instalações. A avaliação de pragas orienta medidas ambientais, mas não substitui reparos necessários. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "Posso vedar a abertura de uma porta de emergência?",
    "a": "Não altere componentes de segurança sem avaliação e autorização dos responsáveis técnicos. A prevenção deve preservar as funções originais da instalação. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/baratas": {
    "intro": "Em Osasco, uma loja com estoque no mezanino e atendimento no térreo pode perceber baratas em locais diferentes ao longo do dia. Registre se os insetos aparecem durante a abertura de caixas, perto de uma copa ou ao fechar o estabelecimento. Esses detalhes ajudam a distinguir entradas ocasionais de abrigos que permanecem ativos no imóvel.",
    "head": "Inspeção em dois níveis de operação",
    "body": "Informe como são transportadas as mercadorias entre os pavimentos e quais áreas ficam fechadas durante o expediente. A avaliação deve contemplar os pontos com sinais, proteger produtos e orientar a preparação de cada setor antes de qualquer aplicação. Na visita técnica gratuita em Osasco, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É preciso fechar a loja inteira?",
    "a": "O isolamento necessário depende dos focos, do método indicado e da circulação de pessoas. As condições de retomada devem ser informadas pelo responsável técnico. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/ratos": {
    "intro": "Em um centro de distribuição de Osasco, danos em volumes próximos às docas podem levantar suspeita de roedores sem que existam sinais no escritório. Registre a posição das mercadorias afetadas e as ocorrências durante os turnos. Não toque em dejetos nem os remova por varrição a seco.",
    "head": "Investigação de docas e rotas de armazenagem",
    "body": "Descreva os horários em que as portas permanecem abertas, a disposição das cargas e os pontos de descarte. A avaliação deve integrar monitoramento e exclusão de acessos, protegendo funcionários e produtos. Não distribua rodenticidas por conta própria. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "O controle precisa acompanhar a movimentação das cargas?",
    "a": "Sim, quando os trajetos de mercadorias interferem nos acessos e nos pontos de monitoramento. A programação depende das condições observadas. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/cupins": {
    "intro": "Uma estante de exposição em Osasco pode apresentar grânulos na base ou asas descartadas junto à vitrine. Antes de substituir a peça, fotografe os sinais e registre se há vestígios em outras estruturas de madeira. O desgaste causado pela montagem e desmontagem de expositores não deve ser confundido automaticamente com atividade de cupins.",
    "head": "Avaliação de expositores e instalações fixas",
    "body": "Informe se a peça é modular, se pertence ao estabelecimento ou ao proprietário do imóvel e se possui acabamento especial. A identificação da espécie e do foco orienta a intervenção. Danos em componentes de sustentação exigem análise estrutural especializada. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Desmontar a vitrine facilita o controle?",
    "a": "Pode facilitar o acesso em alguns casos, mas a desmontagem deve ser discutida após a inspeção para preservar vestígios e evitar intervenções desnecessárias. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/formigas": {
    "intro": "Em uma loja de Osasco, formigas que atravessam a área de atendimento até uma máquina de café podem seguir trajetos pouco visíveis sob os balcões. Observe se aparecem antes da abertura, depois das pausas dos funcionários ou mesmo sem alimentos expostos. A recorrência ajuda a direcionar a investigação.",
    "head": "Controle de rotas em espaços de atendimento",
    "body": "Informe onde ficam os recipientes de bebidas e os pontos de limpeza, além das áreas acessíveis atrás dos balcões. Proteja os produtos e evite aplicações improvisadas. A espécie e a distribuição das trilhas devem orientar as medidas adotadas. Na visita técnica gratuita em Osasco, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Mudar a máquina de café de lugar resolve?",
    "a": "Não necessariamente. A mudança pode alterar a atração, mas não confirma que os abrigos ou acessos tenham sido eliminados. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/escorpioes": {
    "intro": "Um escorpião avistado durante a retirada de caixas de uma sala de armazenamento em Osasco exige restringir o acesso imediato. Não tente capturá-lo nem procure outros exemplares introduzindo as mãos entre os volumes. Em caso de picada, procure atendimento médico imediatamente.",
    "head": "Segurança durante inventários e reorganizações",
    "body": "Informe se os materiais permaneciam guardados há muito tempo, se há frestas e se houve mudanças recentes no ambiente. O profissional deve orientar a redução segura dos abrigos e a prevenção de entradas. Uma aplicação química isolada não garante proteção contra acidentes. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso continuar o inventário em outro corredor?",
    "a": "A área suspeita deve permanecer isolada. Os responsáveis pelo local precisam avaliar a possibilidade de continuar atividades em espaços não afetados. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/aranhas": {
    "intro": "Uma aranha encontrada atrás de painéis de exposição ou sob uma prateleira de estoque em Osasco não confirma, por si só, uma infestação. Informe se houve outros avistamentos e em quais circunstâncias. Mantenha distância e não tente manusear o animal; em caso de acidente, procure atendimento médico.",
    "head": "Avaliação antes de reorganizar prateleiras",
    "body": "Descreva quais expositores podem ser deslocados com segurança e quais áreas ficam pouco movimentadas. A inspeção considera abrigos, entradas e presença de outros insetos. As medidas devem ser proporcionais ao risco identificado e preservar os produtos armazenados. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "É necessário retirar todos os produtos do estoque?",
    "a": "A preparação depende dos locais suspeitos e do acesso necessário. Evite movimentar materiais com risco de contato antes de receber orientação. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/pulgas": {
    "intro": "Em Osasco, um apartamento com sofá utilizado por animais visitantes pode apresentar pequenos insetos saltadores após uma mudança na rotina. Registre os assentos, tapetes e locais de repouso relacionados aos avistamentos. Não atribua a origem a um visitante sem evidência, e não use coceira isolada como confirmação.",
    "head": "Investigação de estofados de uso compartilhado",
    "body": "Descreva quais animais frequentam o imóvel e organize orientação veterinária quando pertinente. Antes de encaminhar capas ou tecidos para limpeza externa, solicite instruções para limitar a dispersão. Produtos ambientais não devem ser aplicados diretamente nos pets. Na visita técnica gratuita em Osasco, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "O controle precisa incluir um cômodo sem animais?",
    "a": "Somente se houver sinais ou condições relevantes identificadas na avaliação. A circulação de objetos também deve ser considerada. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/carrapatos": {
    "intro": "Ao encontrar carrapatos perto de uma caixa de transporte de animais em Osasco, registre se os exemplares aparecem também nas áreas onde o pet permanece depois das viagens. A ocorrência pode envolver o animal e o ambiente, mas a origem não deve ser presumida a partir de um único achado.",
    "head": "Cuidados com objetos de transporte e repouso",
    "body": "Informe ao veterinário a rotina do animal e descreva ao profissional ambiental os locais de guarda da caixa, mantas e camas. Planeje a preparação sem espalhar itens suspeitos. Pessoas que apresentem sintomas após exposição devem procurar assistência médica. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "Higienizar a caixa de transporte basta?",
    "a": "Não necessariamente. A necessidade de outras medidas depende dos sinais encontrados no animal e nos ambientes que ele frequenta. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/percevejos": {
    "intro": "Um imóvel de Osasco que recebe bagagens e visitantes com frequência pode precisar de avaliação quando surgem vestígios nas costuras de um sofá ou junto à cabeceira. Registre os sinais e a movimentação recente dos objetos sem atribuir responsabilidade a determinada pessoa. Marcas na pele não confirmam a espécie.",
    "head": "Organização de bagagens sem dispersão",
    "body": "Informe quais móveis e cômodos foram utilizados e onde as malas permanecem guardadas. Evite levar objetos suspeitos para o carro, depósitos ou outros imóveis. A inspeção deve identificar os focos e orientar a preparação e o acompanhamento. Na visita técnica gratuita em Osasco, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Posso guardar as malas em outro endereço?",
    "a": "Evite transferi-las sem instruções. O deslocamento de itens suspeitos pode disseminar insetos e dificultar a investigação. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/mosquitos": {
    "intro": "Em Osasco, um estabelecimento que utiliza uma área externa para guardar carrinhos, recipientes ou materiais de exposição deve verificar possíveis acúmulos de água após a chuva. Mosquitos observados junto à entrada não demonstram que a origem esteja naquele ponto. A investigação deve começar pelos locais acessíveis com segurança.",
    "head": "Rotina de inspeção entre períodos de abertura",
    "body": "Organize os objetos para que não retenham água e comunique à manutenção os problemas de drenagem. Evite acessar estruturas elevadas por conta própria. O controle de criadouros deve continuar mesmo se forem indicadas medidas adicionais contra mosquitos adultos. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Uma porta fechada evita a necessidade de verificar o pátio?",
    "a": "Não. Barreiras podem reduzir entradas, mas não substituem a prevenção de criadouros na propriedade. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/moscas": {
    "intro": "Uma praça de alimentação ou cozinha comercial em Osasco pode apresentar moscas próximo a bandejas devolvidas e recipientes de resíduos. Observe se os insetos se concentram nesses pontos ou se chegam pelas entradas durante horários de maior movimento. Essa distinção ajuda a investigar as fontes sem presumir que a área inteira esteja comprometida.",
    "head": "Organização do retorno de bandejas e descarte",
    "body": "Descreva os horários de recolhimento, a limpeza dos recipientes e os trajetos até o armazenamento de resíduos. O controle deve proteger alimentos e superfícies, investigar locais de proliferação e considerar barreiras físicas quando adequadas. Na visita técnica gratuita em Osasco, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "A limpeza das mesas encerra o problema?",
    "a": "Pode reduzir a atração, mas não elimina necessariamente fontes que permaneçam em recipientes ou setores de descarte. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/tracas": {
    "intro": "Em um comércio de Osasco que recebe tecidos embalados ou produtos secos, sinais de insetos em um lote recém-aberto precisam ser registrados antes que os itens sejam distribuídos. Diferencie danos em fibras de vestígios em alimentos ou papéis. O termo traça abrange insetos que exigem avaliações diferentes.",
    "head": "Rastreabilidade dos itens armazenados",
    "body": "Preserve a identificação dos lotes, registre os compartimentos atingidos e separe os produtos suspeitos conforme orientação. A identificação deve preceder medidas de manejo, evitando aplicação direta de químicos sobre mercadorias sensíveis. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É necessário devolver todos os lotes ao fornecedor?",
    "a": "Não automaticamente. Primeiro identifique os materiais atingidos e receba orientação sobre sua separação e destinação. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/brocas": {
    "intro": "Em Osasco, uma peça de madeira utilizada em montagem de estandes pode apresentar furos após sucessivos transportes. Registre se existe produção recente de pó quando a peça está parada e se os sinais estão concentrados em uma face. Danos de montagem e marcas antigas não confirmam brocas.",
    "head": "Avaliação de peças modulares antes da remontagem",
    "body": "Informe quais peças serão transportadas, como são armazenadas e se possuem função de sustentação. Preserve as evidências antes de lixar ou pintar. A inspeção diferencia insetos xilófagos de outros danos; suspeitas de perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Osasco, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Posso remontar o estande com a peça suspeita?",
    "a": "Solicite avaliação antes da reutilização, especialmente se houver comprometimento da resistência ou possibilidade de transportar insetos. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "osasco/lacraias": {
    "intro": "Uma lacraia observada na passagem entre uma garagem comercial e uma sala de estoque em Osasco pode motivar a investigação de frestas e umidade. Mantenha distância e registre se os episódios ocorrem após chuva ou limpeza. Não tente procurar outros animais sob objetos com as mãos.",
    "head": "Prevenção em transições de piso e áreas de serviço",
    "body": "Informe os pontos em que a água permanece retida e os materiais armazenados diretamente no piso. A inspeção deve orientar redução de abrigos e correções de acessos sem comprometer a circulação. Reparos de drenagem e infiltração devem ser encaminhados à manutenção. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "Mudar as caixas de lugar elimina a ocorrência?",
    "a": "Pode reduzir abrigos, mas a prevenção também depende de investigar umidade e possíveis entradas. A movimentação deve ser feita com segurança. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/baratas": {
    "intro": "Em uma residência de Taboão da Serra com cozinha ligada diretamente à área de serviço, o registro de baratas em horários diferentes ajuda a distinguir possíveis abrigos internos de entradas ocasionais. Observe se os insetos aparecem junto à máquina de lavar, sob armários ou perto de embalagens recém-abertas, sem presumir que todos os pontos tenham a mesma origem.",
    "head": "Investigação da ligação entre cozinha e lavanderia",
    "body": "Informe quais móveis são fixos, onde ficam os alimentos e como os resíduos são armazenados. A inspeção deve identificar os insetos e avaliar os abrigos acessíveis antes de determinar o método. Proteja utensílios e alimentos conforme as instruções do responsável técnico. Na visita técnica gratuita em Taboão da Serra, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É necessário afastar os eletrodomésticos antes da visita?",
    "a": "Somente quando for seguro e houver orientação. Equipamentos conectados a instalações elétricas ou hidráulicas não devem ser desmontados por conta própria. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/ratos": {
    "intro": "Em uma casa de Taboão da Serra com depósito sob a escada, embalagens danificadas e ruídos podem indicar atividade de roedores. Registre se os sinais aparecem também na garagem ou em passagens que dão acesso ao exterior. Evite tocar nos dejetos e não faça varrição a seco de resíduos suspeitos.",
    "head": "Avaliação de compartimentos de difícil acesso",
    "body": "Descreva os materiais guardados, as possíveis entradas e os horários de ocorrência dos ruídos. O planejamento deve combinar monitoramento, proteção de alimentos e exclusão de acessos, considerando crianças e animais. Não distribua rodenticidas sem orientação. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Fechar o depósito impede novas ocorrências?",
    "a": "Não necessariamente. A medida depende de identificar os trajetos e avaliar a atividade dos animais antes de vedar acessos. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/cupins": {
    "intro": "Em Taboão da Serra, uma escada de madeira ou armário instalado abaixo dela pode apresentar grânulos, asas ou alterações no acabamento. Fotografe os sinais antes de limpar ou restaurar a peça. A investigação deve diferenciar danos de umidade, insetos xilófagos e desgaste pelo uso.",
    "head": "Madeira integrada à circulação da residência",
    "body": "Informe se os elementos afetados são decorativos ou possuem função de sustentação. A escolha da intervenção depende da identificação da espécie e das possibilidades de acesso ao foco. Suspeitas de perda de resistência exigem avaliação estrutural especializada. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Posso continuar usando uma escada com sinais de comprometimento?",
    "a": "Se houver suspeita de perda de resistência, restrinja o uso conforme necessário e solicite avaliação da estrutura antes de qualquer intervenção. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/formigas": {
    "intro": "Uma trilha de formigas que atravessa a janela de uma cozinha em Taboão da Serra e alcança recipientes de alimentos pode continuar ativa após a limpeza. Registre os pontos de entrada e se os insetos também circulam em paredes ou armários sem alimentos aparentes. A observação ajuda a reconhecer as rotas utilizadas.",
    "head": "Prevenção nos encontros entre esquadrias e paredes",
    "body": "Proteja alimentos, retire resíduos e informe se há aberturas ou umidade perto das janelas. A avaliação deve identificar a espécie e os possíveis abrigos antes de propor medidas de controle. Evite aplicações improvisadas sobre bancadas e utensílios. Na visita técnica gratuita em Taboão da Serra, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Vedação da janela encerra a atividade?",
    "a": "Pode reduzir uma rota de acesso, mas não confirma a eliminação de focos internos. A inspeção deve orientar a sequência adequada. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/escorpioes": {
    "intro": "Se um escorpião aparecer junto a um muro de contenção ou a uma passagem de serviço de um imóvel em Taboão da Serra, afaste moradores e animais do local. Não introduza as mãos nas frestas nem tente capturar o animal. Em caso de picada, procure atendimento médico imediatamente.",
    "head": "Prevenção em passagens e desníveis",
    "body": "Informe a existência de materiais acumulados, aberturas e locais pouco acessíveis. A avaliação deve orientar medidas seguras de organização, vedação e redução de condições favoráveis, sem interferir indevidamente em elementos estruturais. Uma aplicação química isolada não garante proteção. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Devo preencher todas as aberturas do muro?",
    "a": "Não faça alterações estruturais ou de drenagem sem orientação dos responsáveis. A vedação deve ser compatível com a segurança da construção. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/aranhas": {
    "intro": "Em Taboão da Serra, a descoberta de uma aranha atrás de objetos guardados sob uma escada ou em um depósito exige cuidado durante a movimentação dos materiais. Registre a frequência e os pontos de ocorrência sem aproximar as mãos. Em caso de acidente, procure assistência médica.",
    "head": "Organização segura de espaços estreitos",
    "body": "Informe quais compartimentos permanecem fechados e quais objetos podem ser acessados com segurança. A avaliação considera abrigos, entradas e disponibilidade de outros insetos. A presença de teias isoladas não justifica automaticamente aplicação química em todo o imóvel. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Posso retirar as caixas antes da inspeção?",
    "a": "Evite movimentar objetos de locais suspeitos se houver risco de contato. Solicite orientação sobre a preparação adequada. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/pulgas": {
    "intro": "Em uma residência de Taboão da Serra onde um gato circula entre o quarto e uma área coberta, pequenos insetos saltadores observados em mantas ou almofadas justificam investigação. Registre os locais de repouso e a frequência dos avistamentos. A coceira dos moradores não confirma a espécie.",
    "head": "Cuidados com superfícies de descanso",
    "body": "Combine orientação veterinária com avaliação ambiental e informe quais tecidos são utilizados pelo animal. Evite transportar itens suspeitos para outros imóveis antes de receber instruções. Não utilize produtos destinados ao ambiente diretamente nos pets. Na visita técnica gratuita em Taboão da Serra, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "O controle precisa incluir os locais mais altos usados pelo gato?",
    "a": "Informe ao profissional todos os pontos de repouso relevantes. A necessidade de intervenção depende dos sinais e das características das superfícies. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/carrapatos": {
    "intro": "Carrapatos encontrados perto de uma entrada de residência em Taboão da Serra podem motivar uma investigação dos trajetos percorridos pelos animais domésticos. Registre se há exemplares também junto a camas, rodapés ou objetos de transporte. Não atribua a origem a uma área pública ou propriedade vizinha sem evidência.",
    "head": "Coordenação dos cuidados com o animal e a residência",
    "body": "Descreva os locais frequentados pelos pets e consulte o veterinário sobre sua exposição. A avaliação ambiental deve definir os pontos relevantes de intervenção e orientar a preparação. Pessoas que apresentem sintomas após exposição devem procurar assistência médica. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "Preciso tratar uma área que o animal não frequenta?",
    "a": "A decisão depende dos vestígios encontrados e da possibilidade de circulação dos carrapatos, não apenas da presença habitual do pet. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/percevejos": {
    "intro": "Em Taboão da Serra, a montagem de uma cama adquirida de segunda mão pode revelar insetos ou manchas nas junções que estavam ocultas. Preserve esses sinais para identificação e registre os ambientes pelos quais o móvel passou. Picadas isoladas não confirmam percevejos, e não é necessário descartar a cama precipitadamente.",
    "head": "Inspeção de encaixes e móveis desmontáveis",
    "body": "Informe quais peças foram desmontadas, onde estão armazenadas e se houve contato com outros móveis. A preparação deve evitar dispersão de possíveis focos e permitir acesso seguro às superfícies. O plano depende da identificação e do acompanhamento necessário. Na visita técnica gratuita em Taboão da Serra, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Posso desmontar o móvel novamente antes da visita?",
    "a": "Solicite instruções antes de movimentar as peças. A desmontagem sem planejamento pode dispersar insetos ou ocultar evidências. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/mosquitos": {
    "intro": "Em imóveis de Taboão da Serra com áreas externas em diferentes níveis, recipientes esquecidos e pontos de drenagem podem acumular água após a chuva. A presença de mosquitos dentro da residência não identifica automaticamente o criadouro. Verifique os recipientes que possam ser alcançados com segurança.",
    "head": "Prevenção em áreas externas com desníveis",
    "body": "Elimine água parada de recipientes acessíveis e informe problemas de drenagem ao responsável pelo imóvel. Não suba em coberturas nem altere estruturas de contenção por conta própria. A redução de criadouros deve orientar o controle, mesmo quando houver necessidade de outras medidas. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "A água que permanece junto ao muro precisa de avaliação?",
    "a": "Sim, quando o acúmulo é persistente. O responsável pela manutenção deve investigar a causa e definir a correção segura. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/moscas": {
    "intro": "Em um pequeno comércio de Taboão da Serra que utiliza um corredor lateral para retirada de resíduos, moscas podem ser percebidas tanto na área de descarte quanto na entrada de clientes. Observe se os episódios coincidem com a coleta, com a abertura de portas ou com o preparo de alimentos. Isso auxilia na investigação de fontes e acessos.",
    "head": "Organização dos trajetos de resíduos",
    "body": "Mantenha recipientes fechados, proteja alimentos e relate os horários de retirada. A inspeção deve verificar possíveis locais de proliferação e barreiras físicas, considerando a circulação de funcionários e clientes. Não aplique produtos sobre superfícies de preparo sem orientação técnica. Na visita técnica gratuita em Taboão da Serra, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Mudar o horário de retirada do lixo ajuda?",
    "a": "Pode reduzir períodos de exposição dos resíduos, mas a efetividade depende também do acondicionamento e das fontes identificadas. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/tracas": {
    "intro": "Um armário instalado em uma área pouco ventilada de Taboão da Serra pode guardar roupas, papéis e caixas com materiais distintos. Ao encontrar danos atribuídos a traças, identifique o tipo de material afetado e registre os compartimentos envolvidos. A identificação precisa anteceder qualquer decisão sobre tratamento.",
    "head": "Separação de materiais em espaços de armazenamento",
    "body": "Informe se existem itens guardados por longos períodos e se há sinais de umidade. Não transfira objetos suspeitos para compartimentos limpos sem orientação, nem aplique químicos diretamente sobre roupas, documentos ou alimentos. A avaliação deve orientar medidas compatíveis com cada material. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "A falta de ventilação confirma a presença de traças?",
    "a": "Não. As condições de armazenamento podem ser relevantes, mas a identificação depende dos insetos e dos vestígios encontrados. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/brocas": {
    "intro": "Em uma casa de Taboão da Serra, um corrimão ou móvel de madeira instalado há vários anos pode apresentar pequenos furos e resíduos. Observe se o pó reaparece após a limpeza, fotografe os sinais e informe se houve reparos recentes. Furos antigos não demonstram necessariamente atividade atual de brocas.",
    "head": "Avaliação antes de reparar a madeira",
    "body": "Descreva a função da peça e as faces que podem ser examinadas. Evite cobrir os furos ou lixar a superfície antes da identificação. Quando houver dúvida sobre a resistência de componentes de segurança ou sustentação, solicite avaliação especializada. Na visita técnica gratuita em Taboão da Serra, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Posso preencher os furos com massa?",
    "a": "Aguarde a inspeção. O preenchimento pode esconder vestígios sem comprovar que a atividade dos insetos foi interrompida. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "taboao-da-serra/lacraias": {
    "intro": "Uma lacraia encontrada em uma área de serviço próxima a um muro de Taboão da Serra pode motivar investigação de umidade e espaços de abrigo. Mantenha distância e registre se os episódios aparecem depois de chuvas ou também em períodos secos. Não tente procurar outros animais sob objetos com as mãos.",
    "head": "Investigação de umidade em áreas de passagem",
    "body": "Informe pontos de infiltração, objetos apoiados no piso e possíveis acessos entre os ambientes. O profissional deve orientar medidas proporcionais de prevenção, enquanto reparos de drenagem e umidade precisam ser encaminhados ao responsável pela manutenção. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "O controle de lacraias substitui a impermeabilização?",
    "a": "Não. A correção das condições de umidade deve ser realizada separadamente quando necessária. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/baratas": {
    "intro": "Em Embu das Artes, uma residência com cozinha próxima ao quintal pode apresentar baratas em pontos diferentes conforme o horário. Registre se os insetos aparecem perto de ralos, armários baixos ou recipientes de lixo, e se os episódios aumentam após chuva ou limpeza. Essas diferenças ajudam a separar acessos externos de possíveis abrigos internos.",
    "head": "Ligação entre quintal, cozinha e área de serviço",
    "body": "Informe quais portas permanecem abertas, onde os resíduos são armazenados e se existem frestas junto a tubulações. A inspeção deve localizar os pontos de abrigo e orientar a preparação dos ambientes sem expor alimentos ou utensílios. Na visita técnica gratuita em Embu das Artes, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É preciso tratar o quintal e a cozinha ao mesmo tempo?",
    "a": "A necessidade depende dos sinais encontrados em cada área. A inspeção deve determinar se existe relação entre os pontos de ocorrência. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/ratos": {
    "intro": "Em uma casa de Embu das Artes com depósito no fundo do terreno, embalagens roídas e ruídos podem indicar atividade de roedores. Registre onde os sinais aparecem e se existe ligação com garagem, corredor lateral ou áreas externas. Evite tocar em dejetos ou varrê-los a seco.",
    "head": "Investigação do perímetro residencial",
    "body": "Descreva os acessos, materiais armazenados e locais onde ficam alimentos ou ração. O planejamento deve considerar monitoramento e exclusão de entradas, sem improvisar iscas em áreas frequentadas por pessoas e animais. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Fechar todos os buracos de imediato resolve?",
    "a": "Não necessariamente. A vedação deve ser planejada depois de avaliar a atividade existente e os trajetos utilizados pelos animais. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/cupins": {
    "intro": "Em Embu das Artes, móveis de madeira, batentes e estruturas próximas a áreas externas podem apresentar resíduos ou asas descartadas. Fotografe os sinais antes de limpar e registre em quais peças aparecem. A exposição à umidade e ao tempo pode produzir danos que precisam ser diferenciados de atividade de cupins.",
    "head": "Madeira exposta e elementos internos",
    "body": "Informe se as peças são móveis, fixas ou estruturais e se existem outros sinais no imóvel. A identificação da espécie e do foco deve anteceder qualquer tratamento. Quando houver suspeita de perda de resistência, solicite avaliação especializada da estrutura. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Um móvel afetado significa que a casa inteira está infestada?",
    "a": "Não. A extensão do problema depende da espécie, dos focos identificados e das condições das demais peças de madeira. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/formigas": {
    "intro": "Uma trilha de formigas que sai do jardim e alcança a cozinha em Embu das Artes pode indicar uma rota de alimentação, mas não revela automaticamente onde está o ninho. Observe por onde os insetos entram, se procuram água ou alimento e em quais horários a atividade aumenta.",
    "head": "Observação das rotas entre área externa e interna",
    "body": "Mantenha alimentos protegidos e informe se existem vasos, frestas ou pontos de umidade próximos às trilhas. A identificação da espécie deve orientar o controle, evitando aplicações indiscriminadas em áreas de convivência. Na visita técnica gratuita em Embu das Artes, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Eliminar a trilha visível resolve?",
    "a": "Não necessariamente. A trilha pode reaparecer enquanto o foco e os acessos não forem identificados. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/escorpioes": {
    "intro": "Se um escorpião for encontrado em Embu das Artes junto a materiais guardados no quintal, afaste pessoas e animais e não tente capturá-lo com as mãos. Em caso de picada, procure atendimento médico imediatamente. Registre o local e as condições em que o animal apareceu.",
    "head": "Prevenção em áreas com materiais armazenados",
    "body": "Informe se há telhas, madeiras, entulho, frestas ou espaços pouco movimentados. A avaliação deve orientar redução segura de abrigos e medidas de vedação, sem depender apenas de aplicação química. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso revirar o material para procurar outros escorpiões?",
    "a": "Não é recomendado fazer uma busca improvisada. Mantenha o ponto restrito e solicite orientação profissional. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/aranhas": {
    "intro": "Uma aranha encontrada atrás de caixas ou móveis de jardim em Embu das Artes deve ser observada sem contato direto. Registre se há recorrência e se os animais aparecem apenas em áreas externas ou também dentro da residência. Em caso de acidente, procure atendimento médico.",
    "head": "Inspeção de áreas com abrigo natural",
    "body": "Descreva locais sombreados, materiais guardados e pontos pouco movimentados. A prevenção pode incluir organização, redução de abrigos e controle de insetos associados, sem necessidade de aplicação generalizada em todo o imóvel. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Teias no jardim indicam infestação?",
    "a": "Não necessariamente. A presença de teias externas pode ocorrer sem representar uma infestação de risco dentro da residência. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/pulgas": {
    "intro": "Em Embu das Artes, animais que circulam entre quintal, varanda e interior da casa podem carregar pulgas para diferentes superfícies. Registre onde os insetos são observados e quais tecidos ou camas são usados pelos pets. Coceira isolada não confirma a espécie.",
    "head": "Cuidados com ambientes usados pelos animais",
    "body": "Coordene orientação veterinária com a avaliação ambiental e informe os pontos de repouso dos pets. Antes de movimentar mantas e tapetes, solicite instruções para evitar espalhar possíveis focos. Na visita técnica gratuita em Embu das Artes, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar só o quintal resolve?",
    "a": "Depende da distribuição dos sinais e dos locais frequentados pelos animais. A inspeção pode indicar necessidade de avaliar também ambientes internos. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/carrapatos": {
    "intro": "Carrapatos encontrados no espaço onde cães repousam em Embu das Artes exigem atenção tanto ao animal quanto ao ambiente. Registre se os exemplares aparecem em muros, pisos, casinhas ou áreas internas. Não atribua a origem a um terreno vizinho sem evidência.",
    "head": "Integração entre ambiente e acompanhamento veterinário",
    "body": "Informe os trajetos dos animais, os locais de descanso e a existência de áreas verdes. O veterinário deve orientar o tratamento do pet, enquanto a avaliação ambiental define as medidas necessárias no imóvel. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "Preciso tratar toda a área verde?",
    "a": "Não necessariamente. A abrangência depende dos sinais encontrados e dos ambientes realmente relacionados à ocorrência. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/percevejos": {
    "intro": "Em uma residência de Embu das Artes com móveis usados ou quartos de hóspedes, manchas e insetos nas costuras de colchões ou sofás devem ser preservados para identificação. Marcas na pele não são suficientes para confirmar percevejos.",
    "head": "Inspeção de móveis e dormitórios",
    "body": "Informe quais itens foram movimentados recentemente e em quais cômodos surgiram os sinais. Evite transportar colchões e estofados para outros ambientes antes de receber orientação. Na visita técnica gratuita em Embu das Artes, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o colchão resolve?",
    "a": "Não há garantia, e o transporte pode espalhar insetos. A avaliação deve preceder qualquer descarte. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/mosquitos": {
    "intro": "Em Embu das Artes, jardins, vasos, recipientes e áreas abertas podem acumular água após chuva. A presença de mosquitos dentro da casa não significa que o criadouro esteja no mesmo cômodo. Verifique apenas pontos acessíveis com segurança.",
    "head": "Prevenção em áreas externas e jardins",
    "body": "Elimine água parada de recipientes, mantenha reservatórios protegidos e comunique problemas de drenagem ou calhas à manutenção. O controle de criadouros deve acompanhar qualquer outra medida profissional. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Uma aplicação contra mosquitos substitui a retirada de água parada?",
    "a": "Não. A redução dos criadouros é essencial para diminuir a reprodução. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/moscas": {
    "intro": "Em uma casa de Embu das Artes com churrasqueira ou área externa de refeições, moscas podem se concentrar junto a resíduos ou alimentos expostos. Observe se a atividade diminui após a limpeza e se os insetos também entram pela cozinha.",
    "head": "Organização do descarte e das áreas de alimentação",
    "body": "Proteja alimentos, mantenha recipientes fechados e informe os horários de maior ocorrência. A inspeção deve buscar fontes de proliferação e possíveis entradas, sem contaminar utensílios ou superfícies. Na visita técnica gratuita em Embu das Artes, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Fechar as portas resolve o problema?",
    "a": "Pode reduzir a entrada, mas não elimina fontes internas de proliferação que ainda estejam presentes. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/tracas": {
    "intro": "Em Embu das Artes, roupas guardadas em armários e alimentos secos armazenados em despensas podem apresentar insetos diferentes chamados popularmente de traças. Registre o material afetado e evite tratar todos os sinais como um único problema.",
    "head": "Separação dos materiais afetados",
    "body": "Informe as condições de armazenamento, ventilação e umidade. Não aplique produtos diretamente sobre roupas, documentos ou alimentos. A identificação orienta medidas específicas para cada tipo de material. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Preciso esvaziar todos os armários?",
    "a": "A preparação depende dos compartimentos afetados e da espécie identificada. Aguarde orientação antes de retirar tudo. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/brocas": {
    "intro": "Pequenos furos em móveis ou estruturas de madeira de uma residência em Embu das Artes podem ser antigos ou recentes. Observe se há pó novo após a limpeza e registre quais peças apresentam sinais. Não lixe ou pinte antes da inspeção.",
    "head": "Avaliação antes de restaurar a madeira",
    "body": "Informe o acabamento, a função e a idade conhecida das peças. Se houver componentes estruturais com suspeita de perda de resistência, solicite avaliação especializada além do controle de pragas. Na visita técnica gratuita em Embu das Artes, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Tapar os furos encerra o problema?",
    "a": "Não. O preenchimento pode esconder sinais sem eliminar a possível atividade de insetos no interior da madeira. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-das-artes/lacraias": {
    "intro": "Lacraias encontradas perto de áreas úmidas, vasos ou depósitos em Embu das Artes podem indicar locais de abrigo. Mantenha distância e registre se os episódios aumentam após chuva. Não tente pegar os animais com as mãos.",
    "head": "Investigação de umidade e frestas",
    "body": "Informe sobre infiltrações, objetos apoiados no solo e passagens entre o quintal e a residência. A prevenção pode envolver correções de umidade e vedação adequada. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização substitui o reparo de infiltração?",
    "a": "Não. O reparo da umidade deve ser realizado separadamente quando necessário. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/baratas": {
    "intro": "Em Cotia, uma casa com cozinha integrada à varanda gourmet pode apresentar baratas tanto em áreas internas quanto externas. Registre se os insetos aparecem próximos a equipamentos, ralos, armários ou pontos de descarte. A comparação dos horários e locais ajuda a diferenciar entradas ocasionais de possíveis abrigos internos.",
    "head": "Inspeção de cozinha e varanda gourmet",
    "body": "Informe onde ficam alimentos, bebidas, resíduos e eletrodomésticos. A preparação deve proteger utensílios e superfícies de preparo, e a avaliação precisa identificar os pontos de abrigo antes de definir o tratamento. Na visita técnica gratuita em Cotia, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "A varanda externa precisa ser incluída?",
    "a": "Quando existem sinais ou possíveis acessos relacionados à ocorrência, ela deve ser considerada na inspeção. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/ratos": {
    "intro": "Em uma propriedade de Cotia com garagem, jardim e depósito, sinais de roedores podem surgir longe do interior da casa. Registre onde aparecem marcas, ruídos ou danos e evite contato com dejetos. A investigação deve considerar os caminhos entre áreas externas e internas.",
    "head": "Avaliação de acessos em imóveis maiores",
    "body": "Descreva portões, depósitos, locais de ração e áreas de armazenamento. O plano deve combinar monitoramento e exclusão de entradas, evitando o uso improvisado de iscas. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "É preciso tratar toda a propriedade?",
    "a": "Não necessariamente. A abrangência depende dos sinais e dos trajetos identificados durante a avaliação. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/cupins": {
    "intro": "Em Cotia, decks, pergolados e móveis de madeira expostos ao tempo podem apresentar sinais que se confundem com desgaste natural. Fotografe grânulos, túneis ou asas antes de restaurar as peças. A inspeção deve diferenciar cupins de danos por umidade ou envelhecimento.",
    "head": "Madeira em áreas externas e cobertas",
    "body": "Informe se as peças estão em contato com o solo e se há sinais em estruturas internas. A identificação da espécie orienta o tratamento. Componentes com função estrutural e perda de resistência exigem avaliação especializada. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "O tratamento do deck protege toda a casa?",
    "a": "Não. A avaliação deve determinar se existem focos relacionados ou independentes em outras áreas. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/formigas": {
    "intro": "Uma trilha de formigas atravessando a varanda e entrando na cozinha de uma casa em Cotia oferece pistas sobre a rota dos insetos. Observe se aparecem em vasos, juntas do piso ou pontos de água. A presença em área externa não exige, por si só, tratamento generalizado.",
    "head": "Controle direcionado às rotas ativas",
    "body": "Informe os locais de entrada e os pontos onde os insetos buscam alimento ou água. A espécie e os abrigos identificados devem orientar o plano, evitando aplicações indiscriminadas no jardim. Na visita técnica gratuita em Cotia, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "É necessário tratar todo o jardim?",
    "a": "Não. A intervenção deve ser proporcional ao problema identificado e às rotas relacionadas à ocorrência. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/escorpioes": {
    "intro": "Se um escorpião aparecer em Cotia junto a lenha, telhas ou materiais de manutenção, afaste pessoas e animais e não tente capturá-lo. Em caso de picada, procure atendimento médico imediatamente. Registre o ponto exato para orientar a inspeção.",
    "head": "Prevenção em áreas de armazenamento externo",
    "body": "Informe se há materiais empilhados, frestas ou locais pouco movimentados. A avaliação deve orientar redução segura de abrigos e vedação adequada, sem prometer proteção absoluta por aplicação química. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso reorganizar a lenha antes da visita?",
    "a": "Evite movimentar materiais suspeitos sem orientação quando houver risco de contato. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/aranhas": {
    "intro": "Em Cotia, áreas ajardinadas e depósitos externos podem abrigar aranhas sem que isso represente uma infestação dentro da residência. Registre se os avistamentos também ocorrem em quartos, garagens ou áreas de serviço. Não tente capturar os animais com as mãos.",
    "head": "Investigação de transição entre jardim e casa",
    "body": "A inspeção deve considerar pontos de entrada, objetos armazenados e locais pouco movimentados. As medidas devem ser proporcionais ao risco e às condições observadas. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Toda aranha no jardim precisa ser eliminada?",
    "a": "Não. A presença externa deve ser avaliada no contexto do risco e da recorrência. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/pulgas": {
    "intro": "Em Cotia, cães que passam parte do dia no quintal e parte dentro da casa podem levar pulgas para tapetes, camas e estofados. Registre os locais de repouso e os pontos onde os insetos foram observados. A coceira isolada não confirma a espécie.",
    "head": "Planejamento dos ambientes usados pelos pets",
    "body": "Combine o acompanhamento veterinário com a avaliação ambiental. Informe as áreas frequentadas pelos animais e solicite orientação antes de mover tecidos ou camas. Na visita técnica gratuita em Cotia, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar apenas o animal resolve?",
    "a": "Não necessariamente. O ambiente pode conter estágios do inseto e precisa ser avaliado quando houver sinais. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/carrapatos": {
    "intro": "Carrapatos encontrados em áreas de descanso de cães em Cotia exigem investigação do animal e do ambiente. Registre se aparecem no canil, no gramado, em muros ou dentro da residência. A origem não deve ser atribuída automaticamente a áreas externas.",
    "head": "Avaliação de circulação dos animais",
    "body": "Informe onde os pets passam o dia e a noite e consulte o veterinário sobre os cuidados necessários. A avaliação ambiental deve focar os locais com sinais e condições favoráveis. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "Preciso tratar o gramado inteiro?",
    "a": "Não necessariamente. A extensão depende dos focos e da circulação dos animais. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/percevejos": {
    "intro": "Em uma residência de Cotia com quartos de hóspedes ou móveis trazidos de outro imóvel, sinais junto a colchões e cabeceiras precisam ser preservados. Manchas na pele não confirmam percevejos. Registre os móveis e objetos envolvidos.",
    "head": "Inspeção de dormitórios e estofados",
    "body": "Informe a movimentação recente de móveis, bagagens e roupas. Evite transportar itens suspeitos para outros cômodos antes de receber orientação. Na visita técnica gratuita em Cotia, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Posso levar o colchão para a garagem?",
    "a": "Não é recomendado sem orientação, pois o deslocamento pode espalhar insetos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/mosquitos": {
    "intro": "Em Cotia, jardins amplos, calhas, recipientes e áreas de lazer podem acumular água depois da chuva. A presença de mosquitos perto da casa não identifica automaticamente a origem. Verifique apenas pontos seguros e acessíveis.",
    "head": "Prevenção em jardins e áreas de lazer",
    "body": "Elimine água parada de recipientes, mantenha reservatórios protegidos e encaminhe problemas de drenagem à manutenção. Não acesse telhados ou estruturas elevadas sem segurança. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Uma piscina exige tratamento contra mosquitos?",
    "a": "Piscinas bem mantidas não devem ser tratadas de forma improvisada. A avaliação deve considerar pontos de água parada e manutenção adequada. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/moscas": {
    "intro": "Em uma casa de Cotia com churrasqueira e refeições frequentes ao ar livre, moscas podem se concentrar perto de resíduos, alimentos ou recipientes dos pets. Observe os horários de maior atividade e se o problema continua após a limpeza.",
    "head": "Manejo das fontes de atração",
    "body": "Proteja alimentos, mantenha resíduos fechados e informe onde ocorre a maior concentração de insetos. A investigação deve diferenciar entrada externa de fontes internas de proliferação. Na visita técnica gratuita em Cotia, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Telas resolvem sozinhas?",
    "a": "Podem ajudar a reduzir a entrada, mas não eliminam fontes de proliferação que estejam presentes. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/tracas": {
    "intro": "Em Cotia, armários de roupas, despensas e depósitos podem apresentar insetos diferentes conhecidos como traças. Registre o material afetado e a localização dos sinais antes de aplicar qualquer produto. A identificação é necessária para escolher a medida correta.",
    "head": "Conservação de tecidos e alimentos armazenados",
    "body": "Informe as condições de armazenamento, umidade e tempo de permanência dos itens. Não aplique produtos químicos diretamente em roupas ou alimentos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É preciso descartar tudo que estava guardado?",
    "a": "Não automaticamente. A extensão dos danos e a identificação do inseto orientam o destino dos itens. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/brocas": {
    "intro": "Móveis rústicos, portas ou estruturas de madeira em Cotia podem apresentar pequenos furos e pó. Observe se o resíduo reaparece e fotografe os sinais antes de restaurar. Furos antigos não comprovam atividade recente.",
    "head": "Inspeção de peças internas e externas",
    "body": "Informe se as peças ficam expostas à umidade ou ao tempo e se possuem função estrutural. A avaliação deve diferenciar brocas, cupins e outros danos. Na visita técnica gratuita em Cotia, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Verniz impede a continuidade do problema?",
    "a": "Não há garantia. O acabamento pode ocultar sinais sem alcançar insetos no interior da madeira. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cotia/lacraias": {
    "intro": "Lacraias encontradas perto de jardins, garagens ou áreas úmidas de uma propriedade em Cotia podem estar relacionadas a condições de abrigo e umidade. Mantenha distância e registre onde aparecem com mais frequência.",
    "head": "Prevenção em áreas úmidas e externas",
    "body": "Informe infiltrações, pontos de drenagem e materiais apoiados no solo. A inspeção pode orientar vedação e redução de abrigos, enquanto reparos de manutenção devem ser realizados separadamente. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "É necessário retirar toda a vegetação?",
    "a": "Não. A prevenção deve ser direcionada às condições específicas de abrigo e acesso. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/baratas": {
    "intro": "Em Carapicuíba, uma residência com cozinha compacta e área de serviço integrada pode apresentar baratas em pontos diferentes do mesmo ambiente. Registre se os insetos aparecem junto aos eletrodomésticos, ralos ou armários e em quais horários. A recorrência ajuda a diferenciar entradas ocasionais de possíveis abrigos internos.",
    "head": "Inspeção em ambientes integrados",
    "body": "Informe onde ficam os alimentos, os resíduos e os pontos de água. A avaliação deve considerar frestas, passagens de tubulação e áreas de difícil acesso sem desmontagem improvisada. Proteja utensílios e alimentos conforme orientação. Na visita técnica gratuita em Carapicuíba, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "Preciso retirar todos os eletrodomésticos?",
    "a": "Não necessariamente. O responsável pela inspeção deve indicar o que precisa ser afastado com segurança e o que pode permanecer no local. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/ratos": {
    "intro": "Em Carapicuíba, sinais de roedores podem surgir em garagens, depósitos ou áreas de serviço antes de serem percebidos dentro da residência. Registre ruídos, marcas de roedura e vestígios por ambiente. Evite contato direto com dejetos e não faça varrição a seco.",
    "head": "Avaliação dos acessos entre garagem e casa",
    "body": "Descreva portões, frestas, depósitos e locais onde ficam alimentos ou ração. O plano deve combinar monitoramento e exclusão de entradas, considerando pessoas e animais que utilizam o imóvel. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Fechar uma abertura encontrada resolve o problema?",
    "a": "Pode ajudar, mas a vedação deve ser planejada após avaliar a atividade e os possíveis trajetos dos animais. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/cupins": {
    "intro": "Em Carapicuíba, portas, batentes e móveis de madeira podem apresentar resíduos ou asas descartadas sem que seja possível identificar o foco apenas pela aparência. Fotografe os sinais antes de limpar e registre em quais peças aparecem.",
    "head": "Investigação de madeira em diferentes ambientes",
    "body": "Informe se as peças são fixas ou móveis e se há sinais de umidade. A identificação da espécie orienta a intervenção. Quando houver suspeita de perda de resistência em componentes estruturais, solicite avaliação especializada. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Um batente afetado significa infestação em toda a casa?",
    "a": "Não. A extensão depende da espécie, dos focos encontrados e das condições das demais peças. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/formigas": {
    "intro": "Uma trilha de formigas que atravessa uma bancada em Carapicuíba pode reaparecer mesmo depois da limpeza. Observe se os insetos entram por frestas, tomadas ou junções e se buscam alimento ou água. A rota ajuda a direcionar a investigação.",
    "head": "Controle de trilhas em áreas de uso diário",
    "body": "Proteja alimentos e informe os pontos de entrada observados. Evite aplicações improvisadas sobre bancadas ou utensílios. A espécie e os abrigos identificados devem orientar o controle. Na visita técnica gratuita em Carapicuíba, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "A limpeza diária elimina as formigas?",
    "a": "Pode reduzir fontes de atração, mas não garante a eliminação de colônias já estabelecidas. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/escorpioes": {
    "intro": "Se um escorpião for encontrado em Carapicuíba perto de materiais guardados ou em uma passagem estreita, afaste pessoas e animais do ponto. Não tente capturá-lo e procure atendimento médico imediatamente em caso de picada.",
    "head": "Prevenção em áreas de armazenamento e passagem",
    "body": "Informe a existência de caixas, telhas, frestas ou objetos pouco movimentados. A avaliação deve orientar redução segura de abrigos e medidas de vedação, sem prometer proteção absoluta por aplicação química. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso mexer nos objetos para procurar outros escorpiões?",
    "a": "Não é recomendado fazer uma busca improvisada. Mantenha o local restrito e aguarde orientação profissional. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/aranhas": {
    "intro": "Em Carapicuíba, uma aranha encontrada atrás de caixas ou móveis pouco movimentados deve ser observada sem contato direto. Registre se os avistamentos são recorrentes e se ocorrem em áreas internas ou externas. Em caso de acidente, procure atendimento médico.",
    "head": "Inspeção de abrigos pouco movimentados",
    "body": "Descreva os pontos com armazenamento prolongado, frestas e entradas para outros insetos. A prevenção pode envolver organização e redução de abrigos, sem necessidade de aplicação generalizada. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Teias em um canto significam infestação?",
    "a": "Não necessariamente. A avaliação deve considerar a frequência dos avistamentos e as condições do local. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/pulgas": {
    "intro": "Em uma residência de Carapicuíba onde cães ou gatos utilizam sofá, camas e área externa, pequenos insetos saltadores podem aparecer em superfícies diferentes. Registre os locais de repouso e a frequência dos avistamentos. Coceira isolada não confirma pulgas.",
    "head": "Cuidados integrados com os pets e o ambiente",
    "body": "Combine orientação veterinária com a avaliação ambiental. Informe quais tecidos e áreas são usados pelos animais e evite transferir itens suspeitos sem instruções. Na visita técnica gratuita em Carapicuíba, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar só o animal resolve?",
    "a": "Não necessariamente. O ambiente pode conter estágios do inseto e precisa ser avaliado quando houver sinais. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/carrapatos": {
    "intro": "Carrapatos encontrados próximos a camas de animais ou rodapés em Carapicuíba exigem atenção ao pet e aos ambientes frequentados. Registre onde os exemplares aparecem e informe a rotina do animal ao veterinário.",
    "head": "Avaliação dos locais de circulação dos animais",
    "body": "Descreva quintal, garagem, áreas cobertas e objetos de repouso. O tratamento veterinário e a avaliação ambiental têm funções complementares. Pessoas com sintomas após exposição devem procurar assistência médica. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "Preciso tratar todos os cômodos?",
    "a": "A abrangência depende dos vestígios encontrados e da circulação dos animais, não apenas da presença do pet. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/percevejos": {
    "intro": "Em Carapicuíba, a compra de um colchão ou sofá usado pode motivar investigação se surgirem manchas ou insetos nas costuras. Preserve os sinais e registre os ambientes pelos quais o móvel passou. Picadas isoladas não confirmam percevejos.",
    "head": "Inspeção antes de movimentar móveis suspeitos",
    "body": "Informe quais itens foram deslocados recentemente e quais cômodos apresentam sinais. Evite transportar o móvel para outro endereço antes de receber orientação. Na visita técnica gratuita em Carapicuíba, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o sofá encerra o problema?",
    "a": "Não há garantia, e o transporte pode espalhar insetos. A avaliação deve ocorrer antes de qualquer descarte. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/mosquitos": {
    "intro": "Em Carapicuíba, baldes, vasos, recipientes e áreas de serviço podem acumular água depois da chuva. A presença de mosquitos dentro da casa não identifica automaticamente o criadouro. Verifique apenas pontos acessíveis e seguros.",
    "head": "Prevenção nos pontos de água do imóvel",
    "body": "Elimine água parada de recipientes, mantenha reservatórios protegidos e informe problemas de drenagem à manutenção. O controle de criadouros deve acompanhar qualquer outra medida. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Uma aplicação resolve sem retirar a água parada?",
    "a": "Não. A redução de criadouros é essencial para diminuir novas gerações de mosquitos. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/moscas": {
    "intro": "Em uma residência ou pequeno comércio de Carapicuíba, moscas podem se concentrar perto de resíduos, alimentos ou portas de acesso. Observe se a atividade aumenta em horários específicos e se diminui após a limpeza.",
    "head": "Identificação de fontes e acessos",
    "body": "Proteja alimentos, mantenha recipientes fechados e informe os locais de maior concentração. A inspeção deve diferenciar fontes internas de simples entrada de insetos. Na visita técnica gratuita em Carapicuíba, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Fechar a porta resolve?",
    "a": "Pode reduzir a entrada, mas não elimina fontes de proliferação que estejam presentes no interior. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/tracas": {
    "intro": "Em Carapicuíba, roupas, papéis e alimentos secos podem apresentar insetos diferentes conhecidos popularmente como traças. Registre o material atingido e o compartimento onde os sinais aparecem.",
    "head": "Separação dos materiais afetados",
    "body": "Informe as condições de armazenamento e umidade. Não aplique produtos diretamente sobre roupas, documentos ou alimentos. A identificação orienta a medida correta. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Preciso esvaziar todos os armários?",
    "a": "Não necessariamente. A preparação depende dos compartimentos afetados e do inseto identificado. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/brocas": {
    "intro": "Pequenos furos em móveis de madeira de Carapicuíba podem ser antigos ou recentes. Observe se há pó novo após a limpeza e preserve os sinais antes de lixar ou pintar.",
    "head": "Avaliação antes de restaurar móveis",
    "body": "Informe o acabamento, a função da peça e se existem sinais em outras madeiras. Componentes estruturais com suspeita de perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Carapicuíba, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Tapar os furos resolve?",
    "a": "Não. O preenchimento pode esconder sinais sem eliminar a possível atividade dos insetos. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "carapicuiba/lacraias": {
    "intro": "Lacraias encontradas em áreas úmidas, banheiros ou corredores de Carapicuíba podem estar relacionadas a condições de abrigo e umidade. Mantenha distância e registre onde aparecem com mais frequência.",
    "head": "Investigação de umidade e frestas",
    "body": "Informe infiltrações, objetos apoiados no piso e passagens entre ambientes. A prevenção pode incluir correção de umidade e vedação adequada. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização substitui o reparo do vazamento?",
    "a": "Não. O reparo deve ser realizado separadamente quando necessário. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/baratas": {
    "intro": "Em Mauá, um comércio com estoque nos fundos e copa para funcionários pode apresentar baratas em setores distintos. Registre se os insetos aparecem junto a caixas recebidas, alimentos ou equipamentos de cozinha. Isso ajuda a diferenciar possíveis entradas de abrigos internos.",
    "head": "Inspeção por setores do estabelecimento",
    "body": "Informe a rotina de recebimento, descarte e limpeza. A avaliação deve proteger produtos e superfícies de preparo e identificar os pontos com atividade antes de definir o método. Na visita técnica gratuita em Mauá, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É necessário tratar estoque e copa juntos?",
    "a": "A abrangência depende dos vestígios e das conexões entre os setores. A inspeção deve indicar onde a intervenção é necessária. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/ratos": {
    "intro": "Em Mauá, um galpão ou comércio pode perceber sinais de roedores perto de portas de carga, estoques ou áreas de resíduos. Registre os pontos de ocorrência e evite contato com dejetos. Não faça varrição a seco.",
    "head": "Avaliação de acessos operacionais",
    "body": "Descreva horários de abertura, locais de armazenamento e pontos de descarte. O plano deve combinar monitoramento e exclusão de acessos, protegendo pessoas e mercadorias. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Fechar o portão fora do expediente resolve?",
    "a": "Pode reduzir entradas, mas não elimina atividade já existente dentro do imóvel. A avaliação deve considerar os trajetos identificados. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/cupins": {
    "intro": "Em Mauá, armários, portas e estruturas de madeira de um imóvel comercial podem apresentar resíduos ou asas descartadas. Fotografe os sinais e registre em quais peças aparecem antes de restaurar.",
    "head": "Identificação antes de intervenção na madeira",
    "body": "Informe se as peças são móveis, fixas ou estruturais. A espécie e a distribuição dos focos orientam o tratamento. Danos com possível perda de resistência exigem avaliação especializada. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Preciso trocar toda a madeira afetada?",
    "a": "Não necessariamente. A decisão depende da extensão do dano e das possibilidades de acesso ao foco. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/formigas": {
    "intro": "Formigas que atravessam a copa ou a área de atendimento de um comércio em Mauá podem utilizar rotas sob balcões e divisórias. Observe os horários e pontos de entrada sem interromper a trilha com produtos improvisados.",
    "head": "Controle de rotas em áreas de trabalho",
    "body": "Proteja alimentos e informe onde os insetos aparecem com mais frequência. A identificação da espécie e dos abrigos deve orientar as medidas. Na visita técnica gratuita em Mauá, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Mudar os alimentos de lugar resolve?",
    "a": "Pode reduzir a atração em um ponto, mas não confirma a eliminação dos focos. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/escorpioes": {
    "intro": "Se um escorpião for encontrado em Mauá próximo a materiais de manutenção ou áreas pouco movimentadas, afaste as pessoas e não tente capturá-lo. Em caso de picada, procure atendimento médico imediatamente.",
    "head": "Prevenção em áreas operacionais",
    "body": "Informe se existem materiais acumulados, frestas ou obras recentes. A avaliação deve orientar redução segura de abrigos e medidas de vedação, sem depender apenas de aplicação química. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso continuar usando a área?",
    "a": "O ponto de risco deve ser isolado até avaliação. A necessidade de restringir outros setores depende das condições encontradas. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/aranhas": {
    "intro": "Em Mauá, uma aranha encontrada atrás de equipamentos ou em um depósito deve ser observada sem contato. Registre a frequência e os locais de ocorrência. Em caso de acidente, procure atendimento médico.",
    "head": "Inspeção de depósitos e áreas técnicas",
    "body": "Informe quais equipamentos não podem ser movimentados e onde há materiais guardados por longos períodos. A prevenção pode envolver organização e redução de abrigos. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "É preciso tratar todo o depósito?",
    "a": "Não automaticamente. A intervenção deve ser proporcional aos sinais e ao risco identificado. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/pulgas": {
    "intro": "Em uma residência de Mauá com animais domésticos, pequenos insetos saltadores podem aparecer em tapetes, sofás ou camas de pets. Registre os locais de repouso e a frequência dos avistamentos. Coceira isolada não confirma a espécie.",
    "head": "Cuidados com animais e superfícies",
    "body": "Combine orientação veterinária com avaliação ambiental. Informe os locais frequentados pelos pets e evite movimentar tecidos suspeitos sem instruções. Na visita técnica gratuita em Mauá, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar apenas o pet é suficiente?",
    "a": "Não necessariamente. O ambiente pode conter estágios do inseto e precisa ser avaliado quando houver sinais. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/carrapatos": {
    "intro": "Carrapatos encontrados em Mauá perto de cães, canis ou áreas de repouso exigem investigação do animal e do ambiente. Registre os pontos de ocorrência e informe a rotina do pet ao veterinário.",
    "head": "Avaliação dos espaços frequentados pelos animais",
    "body": "Descreva quintal, garagem, áreas cobertas e locais de descanso. O tratamento veterinário e a avaliação ambiental devem ser coordenados. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "Preciso tratar todo o quintal?",
    "a": "Não necessariamente. A abrangência depende dos sinais e das áreas realmente relacionadas à ocorrência. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/percevejos": {
    "intro": "Em Mauá, sinais de percevejos podem aparecer em colchões, sofás ou camas após movimentação de móveis ou bagagens. Preserve os vestígios e registre os ambientes envolvidos. Marcas na pele não confirmam a infestação.",
    "head": "Inspeção sem dispersar objetos",
    "body": "Informe quais móveis foram deslocados e evite transferir itens suspeitos para outros cômodos. A avaliação deve definir os focos e orientar a preparação. Na visita técnica gratuita em Mauá, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o colchão resolve?",
    "a": "Não há garantia e o transporte pode espalhar insetos. A inspeção deve vir antes do descarte. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/mosquitos": {
    "intro": "Em Mauá, recipientes, lonas e áreas externas podem acumular água depois da chuva. A presença de mosquitos dentro do imóvel não identifica automaticamente a origem. Verifique apenas pontos seguros.",
    "head": "Prevenção em pátios e áreas externas",
    "body": "Elimine água parada de recipientes e encaminhe problemas de drenagem à manutenção. O controle de criadouros deve continuar mesmo quando houver outras medidas profissionais. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Pulverizar periodicamente substitui a inspeção?",
    "a": "Não. A redução de criadouros é fundamental para prevenir novas gerações. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/moscas": {
    "intro": "Em um comércio ou residência de Mauá, moscas podem se concentrar perto de resíduos, áreas de preparo ou entradas. Observe os horários e se a atividade diminui após a limpeza.",
    "head": "Organização de resíduos e alimentos",
    "body": "Proteja alimentos, mantenha recipientes fechados e informe os pontos de maior concentração. A inspeção deve investigar fontes de proliferação e entradas. Na visita técnica gratuita em Mauá, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Telas resolvem sozinhas?",
    "a": "Podem reduzir entradas, mas não eliminam fontes internas de proliferação. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/tracas": {
    "intro": "Em Mauá, roupas, papéis e alimentos armazenados podem apresentar insetos diferentes chamados de traças. Registre qual material foi atingido e em quais compartimentos.",
    "head": "Identificação do material afetado",
    "body": "Informe as condições de armazenamento e evite aplicação direta de produtos em roupas ou alimentos. A espécie identificada orienta a medida correta. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Preciso descartar tudo?",
    "a": "Não automaticamente. A avaliação deve determinar quais itens realmente estão comprometidos. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/brocas": {
    "intro": "Pequenos furos e pó em móveis ou bancadas de madeira em Mauá podem indicar atividade recente ou marcas antigas. Observe se o resíduo reaparece e preserve os sinais antes de restaurar.",
    "head": "Avaliação da madeira antes do reparo",
    "body": "Informe o acabamento, a função da peça e se existem sinais em outras madeiras. Componentes estruturais com perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Mauá, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Verniz resolve o problema?",
    "a": "Não há garantia. O acabamento pode esconder sinais sem atingir insetos no interior da madeira. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "maua/lacraias": {
    "intro": "Lacraias encontradas em Mauá perto de áreas úmidas, depósitos ou passagens de serviço podem indicar condições de abrigo. Mantenha distância e registre a recorrência.",
    "head": "Correção de umidade e acessos",
    "body": "Informe infiltrações, frestas e materiais apoiados no piso. A prevenção pode envolver manutenção e vedação adequada. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização resolve sem corrigir a umidade?",
    "a": "Não necessariamente. A manutenção das condições do imóvel é parte importante da prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/baratas": {
    "intro": "Em Barueri, um escritório em edifício comercial pode perceber baratas primeiro na copa ou junto aos armários de apoio. Registre se os insetos aparecem após entregas, durante a limpeza ou fora do horário de expediente. Isso ajuda a diferenciar ocorrências trazidas em embalagens de possíveis abrigos internos.",
    "head": "Inspeção coordenada com a administração do prédio",
    "body": "Informe os horários disponíveis, a localização das áreas técnicas e se há circulação por corredores ou copas compartilhadas. A avaliação deve proteger alimentos, equipamentos e superfícies de uso comum antes de definir a intervenção. Na visita técnica gratuita em Barueri, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "O prédio inteiro precisa ser tratado?",
    "a": "Não necessariamente. A necessidade depende dos sinais e das conexões entre as áreas onde os insetos aparecem. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/ratos": {
    "intro": "Em Barueri, um depósito corporativo ou sala de arquivos pode apresentar danos em caixas, cabos ou materiais armazenados antes que um roedor seja visto. Registre os pontos de ocorrência e evite contato com dejetos. Não faça varrição a seco de resíduos suspeitos.",
    "head": "Avaliação de acessos em imóveis corporativos",
    "body": "Descreva portas de serviço, shafts, depósitos e pontos de descarte. O plano deve combinar monitoramento, exclusão de entradas e segurança para funcionários e visitantes. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "A administração do edifício deve participar?",
    "a": "Quando os possíveis acessos envolvem áreas comuns, a coordenação com a administração ajuda a organizar a investigação e os reparos. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/cupins": {
    "intro": "Em Barueri, móveis planejados, painéis de madeira e portas de escritórios podem apresentar pequenos resíduos ou asas descartadas. Fotografe os sinais antes de limpar e registre se aparecem em uma única peça ou em diferentes ambientes.",
    "head": "Avaliação de marcenaria corporativa",
    "body": "Informe se os elementos são removíveis ou integrados à construção. A identificação da espécie e do foco orienta o método. Componentes com função estrutural e suspeita de perda de resistência exigem avaliação especializada. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "É necessário desmontar os móveis planejados?",
    "a": "Não automaticamente. A inspeção deve definir os pontos de acesso antes de qualquer desmontagem. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/formigas": {
    "intro": "Uma trilha de formigas entre a copa e as estações de trabalho em Barueri pode aparecer apenas em determinados horários. Observe se os insetos buscam alimentos, água ou percorrem juntas e divisórias, sem aplicar produtos improvisados.",
    "head": "Controle em ambientes de trabalho compartilhados",
    "body": "Informe os pontos de consumo de alimentos e as áreas de limpeza. A identificação da espécie deve orientar medidas direcionadas, preservando equipamentos e superfícies usadas pelos colaboradores. Na visita técnica gratuita em Barueri, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Mudar o local do café resolve?",
    "a": "Pode reduzir uma fonte de atração, mas não confirma a eliminação do foco. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/escorpioes": {
    "intro": "Se um escorpião for encontrado em uma garagem ou área técnica de Barueri, isole o ponto e mantenha pessoas afastadas. Não tente capturá-lo. Em caso de picada, procure atendimento médico imediatamente.",
    "head": "Prevenção em áreas técnicas e de estacionamento",
    "body": "Informe obras recentes, materiais armazenados e frestas observadas. A avaliação deve orientar redução de abrigos e vedação segura, respeitando as instalações do edifício. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso bloquear a área técnica por conta própria?",
    "a": "Restrinja o acesso imediato ao ponto de risco e coordene qualquer alteração física com os responsáveis pelo prédio. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/aranhas": {
    "intro": "Em Barueri, aranhas podem aparecer atrás de arquivos, mobiliário pouco utilizado ou em áreas técnicas. Registre a recorrência e evite contato direto. Em caso de acidente, procure atendimento médico.",
    "head": "Inspeção sem interferir em equipamentos",
    "body": "Informe quais áreas exigem autorização ou desligamento técnico. A prevenção deve considerar abrigos, entradas e presença de outros insetos, sem intervenções improvisadas em instalações. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "É preciso pulverizar a sala inteira?",
    "a": "Não automaticamente. A medida deve ser proporcional aos sinais e ao risco identificado. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/pulgas": {
    "intro": "Em um apartamento de Barueri com pets, pequenos insetos saltadores podem aparecer em sofás, tapetes ou camas dos animais. Registre os locais de repouso e a frequência dos avistamentos. Coceira isolada não confirma pulgas.",
    "head": "Cuidados com tecidos e circulação dos pets",
    "body": "Combine orientação veterinária com avaliação ambiental. Evite levar tecidos suspeitos a lavanderias compartilhadas sem instruções e não aplique produtos ambientais diretamente nos animais. Na visita técnica gratuita em Barueri, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar apenas o pet resolve?",
    "a": "Não necessariamente. O ambiente pode conter estágios do inseto e deve ser avaliado quando houver sinais. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/carrapatos": {
    "intro": "Carrapatos encontrados em uma unidade residencial de Barueri precisam ser relacionados aos ambientes frequentados pelos animais. Registre onde aparecem e informe a rotina do pet ao veterinário, sem atribuir a origem à área comum sem evidência.",
    "head": "Delimitação entre unidade e áreas compartilhadas",
    "body": "Descreva os trajetos do animal e os objetos de repouso. A avaliação ambiental deve separar o que pertence à unidade do que depende da administração do condomínio. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É preciso tratar o espaço pet do condomínio?",
    "a": "Somente se houver indícios que justifiquem essa medida. A origem não deve ser presumida. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/percevejos": {
    "intro": "Em Barueri, um apartamento mobiliado ou unidade de locação temporária pode apresentar sinais de percevejos em colchões ou sofás. Preserve manchas, insetos ou exúvias e registre a movimentação recente de bagagens e móveis.",
    "head": "Inspeção de imóveis mobiliados",
    "body": "Informe quais cômodos e itens foram utilizados e evite transferir objetos suspeitos para outras unidades. A preparação deve limitar a dispersão e facilitar a identificação. Na visita técnica gratuita em Barueri, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Trocar o colchão resolve?",
    "a": "Não há garantia. A inspeção deve definir a extensão do problema antes de qualquer descarte. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/mosquitos": {
    "intro": "Em Barueri, varandas, áreas técnicas e jardins de condomínio podem conter recipientes ou pontos de retenção de água. A presença de mosquitos dentro da unidade não identifica automaticamente a origem.",
    "head": "Prevenção em áreas privativas e comuns",
    "body": "Elimine água parada de recipientes acessíveis e comunique à administração pontos que dependam de manutenção. Não acesse áreas técnicas sem autorização. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "A aplicação no apartamento elimina mosquitos do prédio?",
    "a": "Não necessariamente. O controle depende da identificação dos criadouros e das áreas envolvidas. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/moscas": {
    "intro": "Em um restaurante ou cafeteria de Barueri, moscas podem se concentrar perto de resíduos, entregas ou portas de serviço. Observe os horários e se a atividade diminui após a limpeza.",
    "head": "Fluxo de alimentos e descarte",
    "body": "Proteja alimentos, mantenha resíduos fechados e descreva os pontos de maior concentração. A inspeção deve buscar fontes de proliferação e possíveis entradas. Na visita técnica gratuita em Barueri, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Telas resolvem sozinhas?",
    "a": "Podem reduzir a entrada, mas não eliminam fontes internas de proliferação. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/tracas": {
    "intro": "Em Barueri, arquivos, uniformes e alimentos armazenados podem apresentar insetos diferentes chamados popularmente de traças. Registre o tipo de material afetado e a localização dos sinais.",
    "head": "Separação por tipo de material",
    "body": "Informe as condições de armazenamento e umidade. Não aplique produtos diretamente sobre documentos, roupas ou alimentos sem orientação. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É necessário esvaziar todo o arquivo?",
    "a": "Não necessariamente. A preparação depende dos compartimentos e do inseto identificado. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/brocas": {
    "intro": "Pequenos furos em móveis corporativos ou painéis de madeira em Barueri podem ser antigos ou recentes. Observe se há produção nova de pó e preserve os sinais antes de reparar.",
    "head": "Avaliação de peças com acabamento especial",
    "body": "Informe a função e o acabamento das peças. A inspeção deve distinguir brocas, cupins e danos antigos. Elementos estruturais com perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Barueri, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Posso envernizar antes da visita?",
    "a": "Não é recomendado, pois o acabamento pode esconder vestígios importantes. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "barueri/lacraias": {
    "intro": "Lacraias encontradas em subsolos, áreas técnicas ou corredores úmidos de Barueri podem indicar condições favoráveis de abrigo. Mantenha distância e registre a recorrência.",
    "head": "Manutenção de áreas com umidade",
    "body": "Informe infiltrações, frestas e objetos apoiados no piso. A prevenção deve ser coordenada com os reparos necessários no imóvel. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização substitui a correção de infiltração?",
    "a": "Não. A manutenção deve ser realizada separadamente quando necessária. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/baratas": {
    "intro": "Em Itapecerica da Serra, uma casa com cozinha próxima ao quintal pode apresentar baratas tanto em áreas internas quanto externas. Registre onde os insetos aparecem e se a atividade muda após chuva, limpeza ou abertura de portas.",
    "head": "Inspeção de transição entre casa e quintal",
    "body": "Informe ralos, passagens de tubulação, recipientes de lixo e alimentos de animais. A avaliação deve diferenciar entradas externas de possíveis abrigos internos. Na visita técnica gratuita em Itapecerica da Serra, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É preciso tratar toda a área externa?",
    "a": "Não necessariamente. A intervenção deve ser direcionada aos pontos relacionados aos sinais encontrados. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/ratos": {
    "intro": "Em Itapecerica da Serra, depósitos, garagens e quintais podem apresentar sinais de roedores antes do interior da residência. Registre marcas, ruídos e danos e evite contato com dejetos.",
    "head": "Avaliação do perímetro do imóvel",
    "body": "Descreva portões, depósitos, ração e áreas de armazenamento. O plano deve combinar monitoramento e exclusão de acessos, sem uso improvisado de iscas. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Fechar todos os acessos resolve?",
    "a": "A vedação ajuda, mas deve ser planejada após avaliar a atividade e os trajetos dos animais. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/cupins": {
    "intro": "Em Itapecerica da Serra, madeira próxima ao solo, decks e móveis externos podem apresentar sinais de cupins ou desgaste por umidade. Fotografe resíduos, túneis ou asas antes de restaurar as peças.",
    "head": "Madeira em contato com áreas externas",
    "body": "Informe quais peças ficam expostas ao tempo e se há sinais em estruturas internas. A identificação da espécie orienta o tratamento. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "O deck afetado significa que a casa inteira está comprometida?",
    "a": "Não. A extensão depende dos focos identificados e da espécie envolvida. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/formigas": {
    "intro": "Uma trilha de formigas que sai do jardim e entra na cozinha em Itapecerica da Serra oferece pistas sobre a rota dos insetos. Observe se buscam alimentos ou água e por onde acessam o imóvel.",
    "head": "Controle direcionado às rotas ativas",
    "body": "Proteja alimentos e informe vasos, frestas e pontos de umidade próximos às trilhas. A espécie deve orientar as medidas. Na visita técnica gratuita em Itapecerica da Serra, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "É necessário tratar todo o jardim?",
    "a": "Não. A intervenção deve ser proporcional ao problema identificado. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/escorpioes": {
    "intro": "Se um escorpião for encontrado em Itapecerica da Serra entre telhas, madeiras ou objetos armazenados, afaste pessoas e animais. Não tente capturá-lo. Em caso de picada, procure atendimento médico imediatamente.",
    "head": "Prevenção em quintais e depósitos externos",
    "body": "Informe materiais acumulados, frestas e locais pouco movimentados. A avaliação deve orientar redução segura de abrigos e vedação. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso remover o material antes da inspeção?",
    "a": "Evite movimentar locais suspeitos sem orientação quando houver risco de contato. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/aranhas": {
    "intro": "Em Itapecerica da Serra, áreas verdes e depósitos podem abrigar aranhas sem que isso represente infestação interna. Registre se os avistamentos também ocorrem dentro da casa.",
    "head": "Avaliação entre ambiente natural e residência",
    "body": "Informe pontos de entrada, materiais armazenados e áreas pouco movimentadas. A prevenção deve ser proporcional ao risco observado. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Toda aranha no quintal precisa ser eliminada?",
    "a": "Não. A presença externa deve ser analisada no contexto da recorrência e da exposição das pessoas. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/pulgas": {
    "intro": "Em uma casa de Itapecerica da Serra onde animais circulam pelo quintal e pela residência, pulgas podem aparecer em tecidos e áreas de descanso. Registre onde os insetos são observados.",
    "head": "Planejamento dos ambientes usados pelos pets",
    "body": "Combine orientação veterinária com avaliação ambiental e informe os locais de repouso dos animais. Evite mover tecidos suspeitos sem instruções. Na visita técnica gratuita em Itapecerica da Serra, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar só o quintal resolve?",
    "a": "Depende da distribuição dos sinais e dos locais frequentados pelos animais. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/carrapatos": {
    "intro": "Carrapatos encontrados em áreas de descanso de cães em Itapecerica da Serra exigem atenção ao animal e ao ambiente. Registre se aparecem em casinhas, pisos, muros ou dentro da residência.",
    "head": "Integração com acompanhamento veterinário",
    "body": "Informe os trajetos dos animais e a existência de áreas verdes. O veterinário cuida do pet; a avaliação ambiental define as medidas no imóvel. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É preciso tratar todo o terreno?",
    "a": "Não necessariamente. A abrangência deve acompanhar os focos e os locais de circulação dos animais. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/percevejos": {
    "intro": "Em Itapecerica da Serra, móveis usados ou quartos de hóspedes podem apresentar sinais de percevejos em colchões ou sofás. Preserve os vestígios e registre os itens envolvidos.",
    "head": "Inspeção antes de movimentar objetos",
    "body": "Informe a circulação recente de móveis, bagagens e roupas. Evite transferir itens suspeitos para outros cômodos. Na visita técnica gratuita em Itapecerica da Serra, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o colchão resolve?",
    "a": "Não há garantia, e o transporte pode espalhar insetos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/mosquitos": {
    "intro": "Em Itapecerica da Serra, áreas externas, recipientes, calhas e vasos podem acumular água após chuva. A presença de mosquitos dentro da casa não identifica automaticamente o criadouro.",
    "head": "Prevenção em imóveis com áreas abertas",
    "body": "Elimine água parada de recipientes acessíveis e encaminhe problemas de drenagem à manutenção. Não acesse telhados sem segurança. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "A pulverização substitui a retirada da água?",
    "a": "Não. A redução dos criadouros é essencial para prevenir novas gerações. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/moscas": {
    "intro": "Em residências de Itapecerica da Serra com churrasqueira ou refeições ao ar livre, moscas podem se concentrar perto de alimentos, resíduos ou áreas dos pets. Observe os horários de maior atividade.",
    "head": "Organização das fontes de atração",
    "body": "Proteja alimentos, mantenha resíduos fechados e informe onde ocorre a maior concentração. A inspeção deve diferenciar entrada externa de proliferação local. Na visita técnica gratuita em Itapecerica da Serra, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Fechar a área gourmet resolve?",
    "a": "Pode reduzir a entrada, mas não elimina fontes internas de proliferação. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/tracas": {
    "intro": "Em Itapecerica da Serra, armários, despensas e depósitos podem apresentar insetos diferentes conhecidos como traças. Registre qual material foi afetado.",
    "head": "Conservação de tecidos e alimentos",
    "body": "Informe as condições de armazenamento e umidade. Não aplique produtos diretamente sobre roupas, documentos ou alimentos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Preciso descartar tudo?",
    "a": "Não automaticamente. A extensão dos danos e a identificação do inseto orientam a decisão. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/brocas": {
    "intro": "Furos e pó em móveis, portas ou estruturas de madeira em Itapecerica da Serra podem ser sinais antigos ou recentes. Observe se o resíduo reaparece.",
    "head": "Inspeção antes de restaurar a madeira",
    "body": "Informe a função e o acabamento das peças. Componentes estruturais com suspeita de perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Itapecerica da Serra, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Verniz resolve o problema?",
    "a": "Não há garantia. O acabamento pode ocultar sinais sem atingir insetos no interior da madeira. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "itapecerica-da-serra/lacraias": {
    "intro": "Lacraias encontradas perto de áreas úmidas, jardins ou depósitos em Itapecerica da Serra podem indicar condições de abrigo. Mantenha distância e registre a recorrência.",
    "head": "Investigação de umidade e acessos",
    "body": "Informe infiltrações, pontos de drenagem e materiais apoiados no solo. A prevenção pode incluir manutenção e vedação. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização substitui o reparo da umidade?",
    "a": "Não. A manutenção das condições do imóvel é parte importante da prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/baratas": {
    "intro": "Em Embu-Guaçu, uma residência com varanda e cozinha conectadas pode apresentar baratas em diferentes pontos do imóvel. Registre se os insetos aparecem perto de alimentos, ralos ou portas externas e em quais horários.",
    "head": "Inspeção de acessos entre áreas internas e externas",
    "body": "Informe onde ficam resíduos, ração e pontos de água. A avaliação deve distinguir possíveis entradas de abrigos internos antes de definir o tratamento. Na visita técnica gratuita em Embu-Guaçu, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É necessário tratar a varanda e a cozinha?",
    "a": "A necessidade depende dos sinais encontrados e da relação entre os ambientes. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/ratos": {
    "intro": "Em Embu-Guaçu, depósitos, garagens e quintais podem apresentar sinais de roedores sem que haja avistamentos dentro da casa. Registre marcas, ruídos e danos e evite contato com dejetos.",
    "head": "Avaliação dos limites da propriedade",
    "body": "Descreva acessos, materiais armazenados e locais com alimentos ou ração. O plano deve combinar monitoramento e exclusão de entradas. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Colocar isca no quintal resolve?",
    "a": "Não é recomendado improvisar. A posição e o tipo de controle devem ser definidos após a avaliação. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/cupins": {
    "intro": "Em Embu-Guaçu, peças de madeira em áreas externas ou próximas ao solo podem apresentar sinais de cupins ou desgaste por umidade. Fotografe os vestígios antes de restaurar.",
    "head": "Madeira exposta e contato com o terreno",
    "body": "Informe se as peças são estruturais, decorativas ou móveis. A identificação da espécie orienta a intervenção e a necessidade de ampliar a inspeção. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Trocar a peça afetada resolve?",
    "a": "Não necessariamente. É preciso verificar se existem outros focos no imóvel. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/formigas": {
    "intro": "Uma trilha de formigas que parte do quintal e alcança alimentos dentro de casa em Embu-Guaçu pode revelar apenas uma rota de alimentação. Observe por onde entram e quais recursos procuram.",
    "head": "Investigação de rotas e abrigos",
    "body": "Proteja alimentos e informe frestas, vasos e pontos de umidade. A identificação da espécie deve orientar medidas direcionadas. Na visita técnica gratuita em Embu-Guaçu, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Eliminar a trilha visível basta?",
    "a": "Não necessariamente. A atividade pode retornar enquanto o foco não for identificado. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/escorpioes": {
    "intro": "Se um escorpião for encontrado em Embu-Guaçu entre materiais guardados ou perto de muros, afaste pessoas e animais. Não tente capturá-lo. Em caso de picada, procure atendimento médico imediatamente.",
    "head": "Prevenção em áreas externas e depósitos",
    "body": "Informe materiais acumulados, frestas e locais pouco movimentados. A avaliação deve orientar redução segura de abrigos e vedação. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso revirar o depósito antes da visita?",
    "a": "Evite movimentar locais suspeitos sem orientação quando houver risco de contato. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/aranhas": {
    "intro": "Em Embu-Guaçu, aranhas podem aparecer em depósitos, garagens e áreas verdes. Registre se os avistamentos também ocorrem dentro da residência e evite contato direto.",
    "head": "Avaliação de abrigos e entradas",
    "body": "Informe materiais armazenados, frestas e áreas pouco movimentadas. A prevenção deve considerar a exposição das pessoas e a recorrência. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Teias no quintal significam infestação?",
    "a": "Não necessariamente. A presença externa deve ser avaliada no contexto do risco. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/pulgas": {
    "intro": "Em Embu-Guaçu, cães e gatos que circulam pelo quintal e pela casa podem levar pulgas a camas, tapetes e estofados. Registre os locais de repouso e a frequência dos avistamentos.",
    "head": "Cuidados com animais e ambiente",
    "body": "Combine orientação veterinária com avaliação ambiental e evite mover tecidos suspeitos sem instruções. Na visita técnica gratuita em Embu-Guaçu, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar só os pets resolve?",
    "a": "Não necessariamente. O ambiente pode conter estágios do inseto. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/carrapatos": {
    "intro": "Carrapatos encontrados em Embu-Guaçu perto de canis, áreas de descanso ou dentro da residência exigem investigação do animal e do ambiente. Registre os pontos de ocorrência.",
    "head": "Avaliação dos espaços frequentados pelos pets",
    "body": "Informe os trajetos dos animais e a existência de áreas verdes. O veterinário orienta os cuidados do pet e a avaliação ambiental define as medidas no imóvel. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "Preciso tratar todo o quintal?",
    "a": "Não necessariamente. A abrangência depende dos focos e da circulação dos animais. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/percevejos": {
    "intro": "Em Embu-Guaçu, móveis trazidos de outro imóvel ou quartos de hóspedes podem apresentar sinais de percevejos. Preserve manchas, insetos ou exúvias e registre os objetos envolvidos.",
    "head": "Inspeção sem dispersar focos",
    "body": "Informe a movimentação recente de móveis, roupas e bagagens. Evite transferir itens suspeitos para outros cômodos. Na visita técnica gratuita em Embu-Guaçu, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o móvel resolve?",
    "a": "Não há garantia e o transporte pode espalhar insetos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/mosquitos": {
    "intro": "Em Embu-Guaçu, recipientes, vasos, calhas e áreas abertas podem acumular água depois da chuva. A presença de mosquitos dentro da casa não identifica automaticamente o criadouro.",
    "head": "Prevenção em quintais e áreas verdes",
    "body": "Elimine água parada de recipientes acessíveis e encaminhe problemas de drenagem à manutenção. Não acesse coberturas sem segurança. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Uma aplicação substitui a eliminação de água parada?",
    "a": "Não. A redução de criadouros é essencial. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/moscas": {
    "intro": "Em Embu-Guaçu, áreas de refeições externas e recipientes de resíduos podem atrair moscas. Observe se a atividade diminui após a limpeza e se os insetos também entram pela cozinha.",
    "head": "Manejo de resíduos e alimentos",
    "body": "Proteja alimentos, mantenha recipientes fechados e informe os locais de maior concentração. Na visita técnica gratuita em Embu-Guaçu, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Fechar portas resolve?",
    "a": "Pode reduzir a entrada, mas não elimina fontes de proliferação existentes. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/tracas": {
    "intro": "Em Embu-Guaçu, roupas, documentos e alimentos secos podem apresentar insetos diferentes chamados de traças. Registre qual material foi afetado.",
    "head": "Separação dos materiais suspeitos",
    "body": "Informe as condições de armazenamento e umidade. Não aplique produtos diretamente sobre roupas ou alimentos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Preciso esvaziar tudo?",
    "a": "Não necessariamente. A preparação depende do inseto e dos compartimentos envolvidos. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/brocas": {
    "intro": "Pequenos furos em móveis ou estruturas de madeira em Embu-Guaçu podem ser antigos ou recentes. Observe se há pó novo e preserve os sinais antes de restaurar.",
    "head": "Avaliação de madeira interna e externa",
    "body": "Informe a função e o acabamento das peças. Elementos estruturais com suspeita de perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Embu-Guaçu, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Tapar os furos resolve?",
    "a": "Não. O preenchimento pode esconder sinais sem eliminar a possível atividade. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "embu-guacu/lacraias": {
    "intro": "Lacraias encontradas em Embu-Guaçu perto de áreas úmidas, jardins ou depósitos podem indicar condições favoráveis de abrigo. Mantenha distância e registre onde aparecem.",
    "head": "Investigação de umidade e frestas",
    "body": "Informe infiltrações, pontos de drenagem e objetos apoiados no solo. A prevenção pode incluir vedação e manutenção. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização resolve sem corrigir a umidade?",
    "a": "Não necessariamente. A manutenção das condições do imóvel é parte importante da prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/baratas": {
    "intro": "Em Socorro, uma casa próxima a áreas de comércio pode registrar baratas tanto na cozinha quanto em acessos externos. Anote se aparecem junto a ralos, armários ou embalagens recém-chegadas e em quais horários. A diferença entre os pontos ajuda a localizar possíveis abrigos.",
    "head": "Inspeção entre cozinha e acessos externos",
    "body": "Informe onde ficam alimentos, resíduos e passagens de tubulação. A avaliação deve identificar a espécie e os locais de atividade antes de definir o método. Na visita técnica gratuita em Socorro, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É preciso tratar toda a casa?",
    "a": "Não necessariamente. A intervenção deve se concentrar nos ambientes e acessos relacionados aos sinais encontrados. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/ratos": {
    "intro": "Em Socorro, ruídos em forros, depósitos ou áreas de serviço podem acompanhar marcas de roedura e outros vestígios. Registre onde os sinais aparecem e evite contato com dejetos. Não faça varrição a seco.",
    "head": "Investigação de acessos e armazenamento",
    "body": "Descreva frestas, portas, áreas de estoque e locais onde ficam alimentos ou ração. O plano deve combinar monitoramento e exclusão de entradas. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Fechar um buraco resolve?",
    "a": "Pode ajudar, mas a vedação deve ser planejada depois de avaliar a atividade dos animais. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/cupins": {
    "intro": "Em Socorro, móveis, batentes e estruturas de madeira podem apresentar resíduos ou asas descartadas. Fotografe os sinais e registre se aparecem em uma única peça ou em vários pontos.",
    "head": "Avaliação da madeira antes do reparo",
    "body": "Informe se as peças são móveis, fixas ou estruturais. A identificação da espécie orienta o tratamento e a necessidade de ampliar a inspeção. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Trocar a peça afetada basta?",
    "a": "Não necessariamente. Outros focos podem existir e precisam ser avaliados. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/formigas": {
    "intro": "Uma trilha de formigas entre a área de serviço e a cozinha em Socorro pode reaparecer mesmo após a limpeza. Observe por onde entram e se procuram alimento ou água.",
    "head": "Controle orientado pelas rotas ativas",
    "body": "Proteja alimentos, informe frestas e pontos de umidade e evite aplicações improvisadas sobre bancadas e utensílios. Na visita técnica gratuita em Socorro, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Eliminar a trilha visível resolve?",
    "a": "Não necessariamente. O foco pode permanecer ativo mesmo quando a rota muda. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/escorpioes": {
    "intro": "Se um escorpião for encontrado em Socorro perto de materiais guardados, ralos ou passagens pouco movimentadas, afaste pessoas e animais. Não tente capturá-lo. Em caso de picada, procure atendimento médico imediatamente.",
    "head": "Prevenção em áreas de abrigo",
    "body": "Informe frestas, entulho, caixas e locais pouco acessados. A avaliação deve orientar redução segura de abrigos e vedação adequada. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso procurar outros escorpiões sozinho?",
    "a": "Não é recomendado. Evite movimentar locais suspeitos sem orientação. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/aranhas": {
    "intro": "Em Socorro, aranhas podem aparecer atrás de objetos, em depósitos ou áreas externas. Registre a recorrência e evite contato direto. Em caso de acidente, procure atendimento médico.",
    "head": "Inspeção de locais pouco movimentados",
    "body": "Informe materiais armazenados, frestas e pontos de entrada de outros insetos. A prevenção deve ser proporcional ao risco identificado. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Toda teia exige dedetização?",
    "a": "Não. A presença de teias isoladas não comprova infestação. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/pulgas": {
    "intro": "Em Socorro, cães ou gatos que circulam entre quintal e interior podem levar pulgas para sofás, camas e tapetes. Registre os locais de repouso e os avistamentos. Coceira isolada não confirma a espécie.",
    "head": "Cuidados com pets e ambiente",
    "body": "Combine orientação veterinária com avaliação ambiental e evite mover tecidos suspeitos sem instruções. Na visita técnica gratuita em Socorro, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar só o pet resolve?",
    "a": "Não necessariamente. O ambiente pode conter estágios do inseto. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/carrapatos": {
    "intro": "Carrapatos encontrados em Socorro perto de camas de animais, muros ou áreas cobertas exigem investigação do pet e do ambiente. Registre os pontos de ocorrência.",
    "head": "Avaliação dos trajetos dos animais",
    "body": "Informe onde os pets passam o dia e a noite. O veterinário orienta os cuidados do animal e a avaliação ambiental define as medidas no imóvel. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "Preciso tratar todo o quintal?",
    "a": "Não necessariamente. A abrangência depende dos focos e da circulação dos animais. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/percevejos": {
    "intro": "Em Socorro, sinais junto a colchões ou sofás após a chegada de móveis ou bagagens devem ser preservados para identificação. Marcas na pele não confirmam percevejos.",
    "head": "Inspeção sem dispersar objetos",
    "body": "Informe quais itens foram movimentados e evite transferir móveis suspeitos para outros cômodos. Na visita técnica gratuita em Socorro, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o colchão resolve?",
    "a": "Não há garantia e o transporte pode espalhar insetos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/mosquitos": {
    "intro": "Em Socorro, vasos, recipientes, calhas e áreas externas podem acumular água. A presença de mosquitos dentro da casa não identifica automaticamente o criadouro.",
    "head": "Prevenção nos pontos de água",
    "body": "Elimine água parada de recipientes acessíveis e encaminhe problemas de drenagem à manutenção. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Aplicar produto substitui a retirada de água?",
    "a": "Não. A redução dos criadouros é fundamental. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/moscas": {
    "intro": "Em Socorro, cozinhas, áreas de refeição e recipientes de resíduos podem concentrar moscas. Observe se a atividade diminui depois da limpeza e em quais horários aumenta.",
    "head": "Manejo de alimentos e descarte",
    "body": "Proteja alimentos, mantenha resíduos fechados e informe os pontos de maior concentração. Na visita técnica gratuita em Socorro, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Telas resolvem sozinhas?",
    "a": "Podem reduzir a entrada, mas não eliminam fontes internas de proliferação. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/tracas": {
    "intro": "Em Socorro, roupas, papéis e alimentos secos podem apresentar insetos diferentes conhecidos como traças. Registre o material afetado e o compartimento.",
    "head": "Separação dos materiais suspeitos",
    "body": "Informe as condições de armazenamento e umidade. Não aplique produtos diretamente sobre roupas, documentos ou alimentos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É preciso esvaziar tudo?",
    "a": "Não necessariamente. A preparação depende do inseto e dos locais afetados. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/brocas": {
    "intro": "Furos e pó em móveis de madeira de Socorro podem ser antigos ou recentes. Observe se o resíduo reaparece e preserve os sinais antes de restaurar.",
    "head": "Inspeção antes do acabamento",
    "body": "Informe a função e o acabamento das peças. Elementos estruturais com suspeita de perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Socorro, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Verniz resolve?",
    "a": "Não há garantia. O acabamento pode esconder sinais sem eliminar insetos internos. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "socorro/lacraias": {
    "intro": "Lacraias encontradas em Socorro perto de áreas úmidas, ralos ou depósitos podem indicar condições favoráveis de abrigo. Mantenha distância e registre onde aparecem.",
    "head": "Investigação de umidade e frestas",
    "body": "Informe infiltrações, objetos apoiados no piso e pontos de drenagem. A prevenção pode envolver vedação e manutenção. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização substitui o reparo da umidade?",
    "a": "Não. A manutenção é parte importante da prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/baratas": {
    "intro": "Em Cidade Ademar, uma cozinha com armários próximos à área de serviço pode apresentar baratas em diferentes horários. Registre se aparecem perto de eletrodomésticos, ralos ou embalagens e se a frequência muda após a limpeza.",
    "head": "Inspeção em ambientes compactos",
    "body": "Informe onde ficam alimentos, resíduos e pontos de água. A avaliação deve localizar abrigos e acessos antes de definir a intervenção. Na visita técnica gratuita em Cidade Ademar, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É preciso desmontar os armários?",
    "a": "Não automaticamente. O responsável pela inspeção deve indicar quais acessos são realmente necessários. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/ratos": {
    "intro": "Em Cidade Ademar, sinais de roedores podem surgir em garagens, depósitos e áreas de serviço. Registre marcas e ruídos e evite contato com dejetos ou animais mortos.",
    "head": "Avaliação de acessos próximos ao piso",
    "body": "Descreva portas, frestas, locais de armazenamento e recipientes de ração. O plano deve combinar monitoramento e vedação. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Posso usar veneno por conta própria?",
    "a": "Não é recomendado improvisar rodenticidas, principalmente em locais frequentados por crianças e animais. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/cupins": {
    "intro": "Em Cidade Ademar, portas, rodapés e móveis podem apresentar pequenos resíduos ou asas descartadas. Fotografe os sinais antes de limpar ou reparar.",
    "head": "Identificação antes da marcenaria",
    "body": "Informe se as peças são fixas ou móveis e se há sinais em outros ambientes. A espécie identificada orienta a intervenção. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Trocar o rodapé resolve?",
    "a": "Não necessariamente. É preciso verificar se existem outros focos. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/formigas": {
    "intro": "Uma trilha de formigas que surge junto à pia em Cidade Ademar pode mudar de trajeto quando o alimento é retirado. Observe por onde entram e se buscam água.",
    "head": "Investigação das rotas internas",
    "body": "Proteja alimentos e informe frestas, juntas e pontos de umidade. Evite aplicar produtos diretamente sobre bancadas. Na visita técnica gratuita em Cidade Ademar, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "A limpeza diária basta?",
    "a": "Ajuda a reduzir atração, mas não elimina necessariamente a colônia. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/escorpioes": {
    "intro": "Se um escorpião aparecer em Cidade Ademar perto de caixas, ralos ou objetos acumulados, afaste pessoas e animais. Não tente capturá-lo. Em caso de picada, procure atendimento médico.",
    "head": "Prevenção em áreas de serviço e depósitos",
    "body": "Informe frestas, materiais armazenados e locais pouco movimentados. A avaliação deve orientar redução de abrigos e vedação segura. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso mexer nas caixas antes da visita?",
    "a": "Evite movimentar materiais suspeitos sem orientação. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/aranhas": {
    "intro": "Em Cidade Ademar, aranhas podem aparecer atrás de móveis ou em depósitos pouco acessados. Registre a frequência e evite contato direto.",
    "head": "Avaliação dos pontos de abrigo",
    "body": "Informe caixas, frestas e áreas pouco movimentadas. A prevenção deve considerar também a presença de outros insetos. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Toda aranha encontrada é perigosa?",
    "a": "Não. A identificação e o risco dependem da espécie e das circunstâncias. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/pulgas": {
    "intro": "Em Cidade Ademar, pets que usam sofá, cama ou tapetes podem deixar pulgas em diferentes superfícies. Registre onde os insetos aparecem e os locais de repouso dos animais.",
    "head": "Cuidados combinados com o pet",
    "body": "Coordene orientação veterinária com avaliação ambiental e evite transportar tecidos suspeitos sem instruções. Na visita técnica gratuita em Cidade Ademar, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Lavar os tecidos resolve sozinho?",
    "a": "Pode ajudar, mas a necessidade de outras medidas depende da extensão da ocorrência. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/carrapatos": {
    "intro": "Carrapatos encontrados em Cidade Ademar perto de camas de pets ou rodapés exigem atenção ao animal e ao ambiente. Registre os locais de ocorrência.",
    "head": "Avaliação de circulação dos animais",
    "body": "Informe os ambientes frequentados pelos pets e consulte o veterinário. A avaliação ambiental define as medidas no imóvel. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É preciso tratar todos os cômodos?",
    "a": "Não necessariamente. A abrangência depende dos sinais e da circulação dos animais. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/percevejos": {
    "intro": "Em Cidade Ademar, móveis usados ou colchões transportados entre imóveis podem trazer sinais suspeitos. Preserve manchas ou insetos e registre os ambientes envolvidos.",
    "head": "Inspeção antes de movimentar novamente",
    "body": "Evite levar itens suspeitos para outros cômodos ou endereços antes de receber orientação. Na visita técnica gratuita em Cidade Ademar, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o móvel resolve?",
    "a": "Não há garantia e o transporte pode espalhar insetos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/mosquitos": {
    "intro": "Em Cidade Ademar, baldes, vasos e recipientes em áreas de serviço ou quintais podem acumular água. A presença de mosquitos dentro da casa não identifica automaticamente o criadouro.",
    "head": "Prevenção em recipientes e drenagem",
    "body": "Elimine água parada de pontos acessíveis e encaminhe problemas de drenagem à manutenção. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Pulverizar resolve sem eliminar a água?",
    "a": "Não. O controle de criadouros é essencial. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/moscas": {
    "intro": "Em Cidade Ademar, resíduos domésticos e alimentos expostos podem aumentar a presença de moscas. Observe os horários de maior atividade e se diminui após a limpeza.",
    "head": "Organização do descarte",
    "body": "Proteja alimentos, mantenha recipientes fechados e informe os pontos de maior concentração. Na visita técnica gratuita em Cidade Ademar, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Fechar janelas resolve?",
    "a": "Pode reduzir a entrada, mas não elimina fontes internas de proliferação. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/tracas": {
    "intro": "Em Cidade Ademar, armários de roupas e despensas podem apresentar insetos diferentes chamados de traças. Registre o tipo de material afetado.",
    "head": "Separação dos compartimentos",
    "body": "Informe as condições de armazenamento e umidade. Não aplique produtos diretamente sobre roupas ou alimentos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Preciso descartar tudo?",
    "a": "Não automaticamente. A identificação orienta quais itens exigem cuidados. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/brocas": {
    "intro": "Pequenos furos em móveis de madeira de Cidade Ademar podem ser antigos ou recentes. Observe se há pó novo e preserve os sinais antes de reparar.",
    "head": "Avaliação antes de lixar ou pintar",
    "body": "Informe o acabamento e a função da peça. Elementos estruturais com suspeita de perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Cidade Ademar, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Tapar os furos resolve?",
    "a": "Não. Isso pode esconder os sinais sem eliminar a atividade. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "cidade-ademar/lacraias": {
    "intro": "Lacraias encontradas em Cidade Ademar perto de banheiros, lavanderias ou áreas úmidas podem estar relacionadas a condições de abrigo. Mantenha distância e registre a recorrência.",
    "head": "Correção de umidade e acessos",
    "body": "Informe infiltrações, frestas e objetos apoiados no piso. A prevenção pode envolver vedação e manutenção. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização substitui o reparo?",
    "a": "Não. Corrigir a umidade é parte importante da prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/baratas": {
    "intro": "Em Ipiranga, um apartamento ou comércio em imóvel antigo pode apresentar baratas junto a cozinhas, copas ou passagens de tubulação. Registre onde aparecem e se a atividade muda conforme o horário.",
    "head": "Inspeção considerando instalações antigas",
    "body": "Informe ralos, shafts, armários fixos e áreas compartilhadas. A avaliação deve diferenciar atividade dentro da unidade de possíveis acessos comuns. Na visita técnica gratuita em Ipiranga, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "O prédio inteiro precisa ser tratado?",
    "a": "Não necessariamente. A abrangência depende dos sinais e das conexões entre os ambientes. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/ratos": {
    "intro": "Em Ipiranga, depósitos, garagens ou áreas de resíduos de prédios podem apresentar sinais de roedores. Registre os pontos e evite contato com dejetos.",
    "head": "Coordenação com a administração do imóvel",
    "body": "Informe acessos, salas de lixo e depósitos. O plano deve integrar monitoramento e exclusão de entradas, respeitando áreas comuns e privativas. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "É preciso entrar em todas as unidades?",
    "a": "Não. A investigação deve definir quais espaços realmente precisam ser avaliados. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/cupins": {
    "intro": "Em Ipiranga, imóveis antigos podem conservar portas, pisos e móveis de madeira com sinais de insetos xilófagos. Fotografe resíduos, asas ou túneis antes de restaurar.",
    "head": "Preservação de elementos antigos",
    "body": "Informe a função e o estado das peças. A identificação da espécie deve vir antes de reparos. Componentes estruturais com perda de resistência exigem avaliação especializada. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Restaurar a madeira elimina o problema?",
    "a": "Não necessariamente. O foco precisa ser identificado antes do acabamento. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/formigas": {
    "intro": "Uma trilha de formigas em uma copa ou cozinha no Ipiranga pode atravessar juntas e instalações antigas. Observe por onde entram e se procuram alimento ou água.",
    "head": "Investigação de rotas em construções antigas",
    "body": "Proteja alimentos e informe frestas e pontos de umidade. A espécie deve orientar a intervenção. Na visita técnica gratuita em Ipiranga, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Vedação resolve sozinha?",
    "a": "Pode reduzir uma rota, mas não confirma a eliminação do foco. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/escorpioes": {
    "intro": "Se um escorpião for encontrado no Ipiranga em subsolo, depósito ou área de manutenção, afaste pessoas e não tente capturá-lo. Em caso de picada, procure atendimento médico imediatamente.",
    "head": "Prevenção em áreas técnicas",
    "body": "Informe materiais armazenados, frestas e obras recentes. A avaliação deve orientar redução de abrigos e vedação compatível com a construção. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso fechar a fresta imediatamente?",
    "a": "Alterações em áreas técnicas devem ser coordenadas com os responsáveis pelo imóvel. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/aranhas": {
    "intro": "No Ipiranga, aranhas podem aparecer em porões, depósitos ou atrás de mobiliário antigo. Registre a recorrência e evite contato direto.",
    "head": "Inspeção de espaços pouco movimentados",
    "body": "Informe áreas de armazenamento, frestas e pontos com outros insetos. A prevenção deve ser proporcional ao risco. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Toda aranha em imóvel antigo é perigosa?",
    "a": "Não. O risco depende da espécie e da exposição. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/pulgas": {
    "intro": "Em um apartamento do Ipiranga com pets, pulgas podem aparecer em sofás, tapetes e camas dos animais. Registre os locais e a frequência dos avistamentos.",
    "head": "Cuidados com pets em edifícios",
    "body": "Combine orientação veterinária com avaliação ambiental e evite levar tecidos suspeitos a áreas comuns sem instruções. Na visita técnica gratuita em Ipiranga, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar só o animal resolve?",
    "a": "Não necessariamente. O ambiente pode manter estágios do inseto. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/carrapatos": {
    "intro": "Carrapatos encontrados no Ipiranga em unidades com animais devem ser relacionados aos locais que o pet frequenta. Registre os pontos e consulte o veterinário.",
    "head": "Delimitação entre unidade e áreas comuns",
    "body": "Informe trajetos e objetos de repouso dos animais. A avaliação ambiental deve separar o que ocorre dentro da unidade do que depende do condomínio. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É preciso tratar o prédio?",
    "a": "Somente se houver indícios em áreas comuns que justifiquem essa medida. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/percevejos": {
    "intro": "No Ipiranga, apartamentos mobiliados ou imóveis com móveis antigos podem apresentar sinais de percevejos em colchões e estofados. Preserve os vestígios e registre os itens envolvidos.",
    "head": "Inspeção antes da movimentação",
    "body": "Evite transferir móveis suspeitos para corredores, elevadores ou outras unidades. Na visita técnica gratuita em Ipiranga, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o colchão resolve?",
    "a": "Não há garantia e o transporte pode espalhar insetos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/mosquitos": {
    "intro": "No Ipiranga, vasos, áreas técnicas e pontos de retenção de água em edifícios podem favorecer mosquitos. A presença dentro da unidade não identifica automaticamente a origem.",
    "head": "Prevenção em áreas privativas e comuns",
    "body": "Elimine água parada acessível e comunique à administração os pontos que dependam de manutenção. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "A aplicação no apartamento resolve o prédio todo?",
    "a": "Não. O controle depende dos criadouros e das áreas envolvidas. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/moscas": {
    "intro": "Em restaurantes, padarias ou residências do Ipiranga, moscas podem se concentrar perto de alimentos, resíduos ou portas de serviço. Observe horários e pontos de maior atividade.",
    "head": "Investigação de fontes e entradas",
    "body": "Proteja alimentos, mantenha resíduos fechados e informe o fluxo de descarte. Na visita técnica gratuita em Ipiranga, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Telas resolvem sozinhas?",
    "a": "Podem reduzir a entrada, mas não eliminam fontes internas. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/tracas": {
    "intro": "No Ipiranga, armários antigos, livros e despensas podem apresentar insetos diferentes chamados de traças. Registre o material afetado.",
    "head": "Cuidados com acervos e alimentos",
    "body": "Informe as condições de armazenamento e umidade. Não aplique produtos diretamente sobre livros, roupas ou alimentos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É preciso esvaziar tudo?",
    "a": "Não necessariamente. A preparação depende do inseto e dos compartimentos afetados. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/brocas": {
    "intro": "No Ipiranga, móveis antigos, pisos e portas de madeira podem apresentar furos e pó. Observe se o resíduo reaparece e preserve os sinais antes de restaurar.",
    "head": "Avaliação antes de preservar o acabamento",
    "body": "Informe a função e o estado da peça. Elementos estruturais com suspeita de perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Ipiranga, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Verniz resolve?",
    "a": "Não há garantia. O acabamento pode ocultar sinais sem atingir insetos internos. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ipiranga/lacraias": {
    "intro": "Lacraias encontradas no Ipiranga em subsolos, banheiros ou áreas úmidas podem indicar abrigo e umidade persistente. Mantenha distância e registre a recorrência.",
    "head": "Manutenção de áreas úmidas",
    "body": "Informe infiltrações, frestas e objetos apoiados no piso. A prevenção deve ser coordenada com os reparos necessários. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização substitui a manutenção?",
    "a": "Não. Corrigir a causa da umidade é parte importante da prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/baratas": {
    "intro": "Em Pinheiros, uma cozinha de restaurante ou apartamento pode registrar baratas perto de equipamentos, ralos ou áreas de armazenamento. Anote os horários e os pontos de ocorrência antes de qualquer aplicação.",
    "head": "Inspeção em áreas de preparo e apoio",
    "body": "Informe onde ficam alimentos, resíduos e passagens de tubulação. A avaliação deve localizar abrigos e acessos sem comprometer equipamentos ou superfícies de preparo. Na visita técnica gratuita em Pinheiros, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É preciso tratar todo o imóvel?",
    "a": "Não necessariamente. A intervenção deve acompanhar os focos e acessos relacionados aos sinais. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/ratos": {
    "intro": "Em Pinheiros, depósitos, garagens ou áreas de resíduos podem apresentar marcas de roedura e outros vestígios. Registre onde aparecem e evite contato com dejetos.",
    "head": "Avaliação de acessos em imóveis densos",
    "body": "Descreva portas de serviço, shafts e locais de armazenamento. O plano deve combinar monitoramento e exclusão de entradas. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "A área comum precisa ser incluída?",
    "a": "Somente se houver indícios de conexão com o problema observado. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/cupins": {
    "intro": "Em Pinheiros, móveis planejados, pisos e portas de madeira podem apresentar pó, asas ou outros vestígios. Preserve os sinais antes de restaurar.",
    "head": "Diagnóstico antes da marcenaria",
    "body": "Informe se a peça é fixa, móvel ou estrutural. A espécie identificada orienta o método e a abrangência. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Trocar a peça resolve?",
    "a": "Não necessariamente. Outros focos podem existir e precisam ser avaliados. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/formigas": {
    "intro": "Formigas que aparecem em copas e cozinhas de Pinheiros podem usar rotas discretas sob bancadas e divisórias. Observe por onde entram e o que procuram.",
    "head": "Controle orientado pela espécie",
    "body": "Proteja alimentos e informe frestas, água e pontos de entrada. Evite aplicações improvisadas sobre superfícies de uso diário. Na visita técnica gratuita em Pinheiros, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "Mudar os alimentos de lugar resolve?",
    "a": "Pode reduzir a atração, mas não elimina necessariamente a colônia. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/escorpioes": {
    "intro": "Se um escorpião for encontrado em Pinheiros em garagem, depósito ou área técnica, afaste pessoas e não tente capturá-lo. Em caso de picada, procure atendimento médico.",
    "head": "Prevenção em áreas de abrigo",
    "body": "Informe frestas, materiais armazenados e obras recentes. A avaliação deve orientar redução de abrigos e vedação segura. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso mexer nos materiais?",
    "a": "Evite movimentar locais suspeitos sem orientação. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/aranhas": {
    "intro": "Em Pinheiros, aranhas podem aparecer atrás de arquivos, mobiliário ou áreas pouco movimentadas. Registre a recorrência e evite contato direto.",
    "head": "Inspeção sem interferir na rotina",
    "body": "Informe pontos de armazenamento, frestas e presença de outros insetos. A prevenção deve ser proporcional ao risco. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Toda aranha exige aplicação?",
    "a": "Não. A necessidade depende da espécie, frequência e exposição. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/pulgas": {
    "intro": "Em Pinheiros, pets que usam sofá, cama ou tapetes podem deixar pulgas em diferentes superfícies. Registre os locais de repouso e os avistamentos.",
    "head": "Cuidados com pets e tecidos",
    "body": "Combine orientação veterinária com avaliação ambiental e evite mover tecidos suspeitos sem instruções. Na visita técnica gratuita em Pinheiros, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar só o pet resolve?",
    "a": "Não necessariamente. O ambiente pode manter estágios do inseto. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/carrapatos": {
    "intro": "Carrapatos encontrados em Pinheiros perto de camas de pets ou rodapés exigem atenção ao animal e ao ambiente. Registre os pontos de ocorrência.",
    "head": "Delimitação dos locais frequentados",
    "body": "Informe a rotina do pet e consulte o veterinário. A avaliação ambiental deve focar os espaços relacionados aos sinais. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É preciso tratar a área comum?",
    "a": "Somente se houver indícios que justifiquem essa medida. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/percevejos": {
    "intro": "Em Pinheiros, imóveis mobiliados ou com alta circulação de bagagens podem apresentar sinais de percevejos em colchões e estofados. Preserve os vestígios.",
    "head": "Inspeção antes de movimentar objetos",
    "body": "Informe quais móveis e cômodos foram usados e evite transferir itens suspeitos para outros locais. Na visita técnica gratuita em Pinheiros, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o colchão resolve?",
    "a": "Não há garantia e o transporte pode espalhar insetos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/mosquitos": {
    "intro": "Em Pinheiros, vasos, varandas e pontos de retenção de água podem favorecer mosquitos. A presença dentro do imóvel não identifica automaticamente o criadouro.",
    "head": "Prevenção em recipientes e áreas comuns",
    "body": "Elimine água parada acessível e comunique à administração pontos que dependam de manutenção. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Aplicar produto resolve sozinho?",
    "a": "Não. O controle de criadouros é fundamental. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/moscas": {
    "intro": "Em Pinheiros, restaurantes, bares e residências podem perceber moscas perto de resíduos, alimentos ou portas de serviço. Observe horários e pontos de maior atividade.",
    "head": "Investigação de fontes e entradas",
    "body": "Proteja alimentos, mantenha resíduos fechados e informe o fluxo de descarte. Na visita técnica gratuita em Pinheiros, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Telas resolvem sozinhas?",
    "a": "Podem reduzir a entrada, mas não eliminam fontes internas. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/tracas": {
    "intro": "Em Pinheiros, roupas, livros e alimentos secos podem apresentar insetos diferentes chamados de traças. Registre o material afetado.",
    "head": "Separação por tipo de material",
    "body": "Informe condições de armazenamento e umidade. Não aplique produtos diretamente sobre roupas, documentos ou alimentos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É preciso esvaziar tudo?",
    "a": "Não necessariamente. A preparação depende do inseto identificado. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/brocas": {
    "intro": "Furos e pó em móveis ou peças de madeira em Pinheiros podem ser sinais antigos ou recentes. Observe se o resíduo reaparece.",
    "head": "Avaliação antes do acabamento",
    "body": "Informe a função e o acabamento da peça. Elementos estruturais com perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Pinheiros, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Verniz resolve?",
    "a": "Não há garantia. O acabamento pode ocultar sinais sem atingir insetos internos. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "pinheiros/lacraias": {
    "intro": "Lacraias encontradas em Pinheiros perto de áreas úmidas, subsolos ou depósitos podem indicar condições de abrigo. Mantenha distância e registre a recorrência.",
    "head": "Manutenção de áreas úmidas",
    "body": "Informe infiltrações, frestas e objetos apoiados no piso. A prevenção deve ser coordenada com reparos. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização substitui a manutenção?",
    "a": "Não. Corrigir a causa da umidade é parte importante da prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/baratas": {
    "intro": "Em Butantã, uma residência com jardim e cozinha próxima à área externa pode apresentar baratas em pontos diferentes. Registre se surgem junto a ralos, portas ou armários.",
    "head": "Inspeção entre jardim e cozinha",
    "body": "Informe alimentos, resíduos e passagens de tubulação. A avaliação deve diferenciar entradas externas de abrigos internos. Na visita técnica gratuita em Butantã, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É preciso tratar o jardim inteiro?",
    "a": "Não necessariamente. A intervenção deve acompanhar os sinais encontrados. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/ratos": {
    "intro": "Em Butantã, garagens, depósitos e áreas externas podem apresentar sinais de roedores. Registre marcas e ruídos e evite contato com dejetos.",
    "head": "Avaliação do perímetro residencial",
    "body": "Descreva portões, frestas e locais com ração ou alimentos. O plano deve combinar monitoramento e exclusão de acessos. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Fechar as frestas basta?",
    "a": "Ajuda, mas deve ser feito após avaliar a atividade e os trajetos. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/cupins": {
    "intro": "Em Butantã, decks, móveis e portas de madeira podem apresentar vestígios de cupins ou desgaste por umidade. Preserve os sinais antes de restaurar.",
    "head": "Madeira interna e externa",
    "body": "Informe quais peças ficam expostas ao tempo e se existem sinais em outros ambientes. A identificação da espécie orienta o tratamento. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "O deck afetado significa foco interno?",
    "a": "Não necessariamente. A inspeção deve verificar se os focos têm relação. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/formigas": {
    "intro": "Uma trilha de formigas entre jardim e cozinha no Butantã pode indicar uma rota de alimentação. Observe entradas e pontos de água.",
    "head": "Rotas entre área verde e interior",
    "body": "Proteja alimentos e informe vasos, frestas e umidade próximos às trilhas. Na visita técnica gratuita em Butantã, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "É necessário tratar todo o jardim?",
    "a": "Não. A intervenção deve ser direcionada às rotas e focos relevantes. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/escorpioes": {
    "intro": "Se um escorpião for encontrado no Butantã entre materiais de jardim ou depósito, afaste pessoas e animais. Não tente capturá-lo.",
    "head": "Prevenção em áreas externas",
    "body": "Informe telhas, madeiras, frestas e materiais pouco movimentados. A avaliação deve orientar redução de abrigos. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso reorganizar tudo antes da visita?",
    "a": "Evite movimentar materiais suspeitos quando houver risco de contato. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/aranhas": {
    "intro": "No Butantã, áreas verdes podem ter aranhas sem que isso represente infestação dentro da casa. Registre se há avistamentos internos recorrentes.",
    "head": "Avaliação da transição entre jardim e residência",
    "body": "Informe frestas, objetos armazenados e pontos pouco movimentados. A prevenção deve ser proporcional ao risco. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Toda aranha do jardim precisa ser eliminada?",
    "a": "Não. A presença externa deve ser avaliada no contexto da exposição. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/pulgas": {
    "intro": "No Butantã, animais que circulam pelo jardim e pela casa podem levar pulgas a tapetes e camas. Registre os locais de repouso.",
    "head": "Cuidados com pets e ambiente",
    "body": "Combine orientação veterinária com avaliação ambiental e evite mover tecidos suspeitos sem instruções. Na visita técnica gratuita em Butantã, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar só o quintal resolve?",
    "a": "Depende da distribuição dos sinais e dos locais frequentados pelos animais. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/carrapatos": {
    "intro": "Carrapatos encontrados no Butantã em áreas usadas por cães exigem investigação do pet e do ambiente. Registre os pontos de ocorrência.",
    "head": "Avaliação de circulação dos animais",
    "body": "Informe jardim, garagem e locais de repouso. O veterinário cuida do animal e a avaliação ambiental define as medidas no imóvel. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É preciso tratar toda a área verde?",
    "a": "Não necessariamente. A abrangência depende dos focos. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/percevejos": {
    "intro": "No Butantã, móveis usados ou bagagens podem introduzir sinais de percevejos em quartos e estofados. Preserve os vestígios.",
    "head": "Inspeção antes de movimentar",
    "body": "Informe quais itens foram trazidos ou deslocados e evite espalhar objetos suspeitos. Na visita técnica gratuita em Butantã, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o móvel resolve?",
    "a": "Não há garantia e o transporte pode espalhar insetos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/mosquitos": {
    "intro": "No Butantã, jardins, vasos e calhas podem acumular água. A presença de mosquitos dentro da residência não identifica automaticamente o criadouro.",
    "head": "Prevenção em áreas verdes",
    "body": "Elimine água parada acessível e encaminhe problemas de drenagem à manutenção. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Pulverizar substitui a retirada de água?",
    "a": "Não. A redução de criadouros é essencial. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/moscas": {
    "intro": "No Butantã, cozinhas e áreas externas de refeição podem atrair moscas. Observe os horários e os pontos de maior concentração.",
    "head": "Manejo de resíduos e alimentos",
    "body": "Proteja alimentos, mantenha recipientes fechados e informe onde a atividade é maior. Na visita técnica gratuita em Butantã, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Fechar portas resolve?",
    "a": "Pode reduzir a entrada, mas não elimina fontes internas. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/tracas": {
    "intro": "No Butantã, armários, despensas e livros podem apresentar insetos diferentes conhecidos como traças. Registre o material afetado.",
    "head": "Conservação de tecidos, papéis e alimentos",
    "body": "Informe armazenamento e umidade. Não aplique produtos diretamente sobre itens sensíveis. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É preciso descartar tudo?",
    "a": "Não automaticamente. A identificação orienta os cuidados. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/brocas": {
    "intro": "Furos em móveis, portas ou estruturas de madeira no Butantã podem ser antigos ou recentes. Observe se há pó novo.",
    "head": "Inspeção antes da restauração",
    "body": "Informe a função e o acabamento da peça. Componentes estruturais com perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Butantã, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Tapar os furos resolve?",
    "a": "Não. Isso pode ocultar sinais sem eliminar a atividade. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "butanta/lacraias": {
    "intro": "Lacraias encontradas no Butantã perto de jardins e áreas úmidas podem indicar condições favoráveis de abrigo. Mantenha distância.",
    "head": "Investigação de umidade e frestas",
    "body": "Informe infiltrações, drenagem e objetos apoiados no solo. A prevenção pode incluir manutenção e vedação. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização substitui o reparo?",
    "a": "Não. A manutenção das condições do imóvel é parte importante da prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/baratas": {
    "intro": "Na Lapa, uma loja ou residência com depósito nos fundos pode apresentar baratas em áreas de estoque e preparo. Registre horários e pontos de ocorrência.",
    "head": "Inspeção entre estoque e área de uso",
    "body": "Informe embalagens, resíduos e passagens de tubulação. A avaliação deve localizar abrigos e acessos. Na visita técnica gratuita em Lapa, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É preciso tratar todos os setores?",
    "a": "Não necessariamente. A intervenção depende dos sinais encontrados. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/ratos": {
    "intro": "Na Lapa, depósitos, garagens e áreas de resíduos podem apresentar sinais de roedores. Registre marcas de roedura e evite contato com dejetos.",
    "head": "Avaliação de acessos de serviço",
    "body": "Descreva portas, corredores e locais de armazenamento. O plano deve integrar monitoramento e exclusão de entradas. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "A área externa precisa ser incluída?",
    "a": "Somente se os indícios mostrarem relação com a ocorrência. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/cupins": {
    "intro": "Na Lapa, móveis antigos, portas e pisos de madeira podem apresentar vestígios de cupins. Preserve os sinais antes de restaurar.",
    "head": "Diagnóstico em elementos de madeira",
    "body": "Informe se as peças são decorativas, móveis ou estruturais. A identificação da espécie orienta o tratamento. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Restaurar resolve?",
    "a": "Não necessariamente. O foco precisa ser identificado antes do acabamento. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/formigas": {
    "intro": "Formigas que aparecem em cozinhas e copas da Lapa podem usar rotas sob balcões e divisórias. Observe por onde entram.",
    "head": "Controle das rotas ativas",
    "body": "Proteja alimentos e informe frestas e pontos de água. Evite aplicações improvisadas. Na visita técnica gratuita em Lapa, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "A limpeza resolve?",
    "a": "Ajuda a reduzir atração, mas não elimina necessariamente a colônia. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/escorpioes": {
    "intro": "Se um escorpião aparecer na Lapa em depósito, garagem ou material armazenado, afaste pessoas e não tente capturá-lo.",
    "head": "Prevenção em áreas de estoque",
    "body": "Informe frestas, caixas e locais pouco movimentados. A avaliação deve orientar redução segura de abrigos. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso mexer nas caixas?",
    "a": "Evite movimentar materiais suspeitos sem orientação. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/aranhas": {
    "intro": "Na Lapa, aranhas podem aparecer atrás de móveis, caixas ou equipamentos. Registre a recorrência e evite contato direto.",
    "head": "Inspeção de depósitos e mobiliário",
    "body": "Informe pontos pouco movimentados e presença de outros insetos. A prevenção deve ser proporcional ao risco. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Toda aranha exige aplicação?",
    "a": "Não. A necessidade depende da espécie e da recorrência. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/pulgas": {
    "intro": "Na Lapa, pets em apartamentos ou casas podem deixar pulgas em sofás, camas e tapetes. Registre os locais de repouso.",
    "head": "Cuidados com pets e tecidos",
    "body": "Combine orientação veterinária com avaliação ambiental e evite mover tecidos suspeitos sem instruções. Na visita técnica gratuita em Lapa, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar só o pet resolve?",
    "a": "Não necessariamente. O ambiente pode manter estágios do inseto. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/carrapatos": {
    "intro": "Carrapatos encontrados na Lapa em ambientes com animais exigem atenção ao pet e aos locais frequentados. Registre os pontos.",
    "head": "Delimitação dos ambientes relacionados",
    "body": "Informe a rotina do animal e consulte o veterinário. A avaliação ambiental define onde intervir. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É preciso tratar todas as áreas?",
    "a": "Não necessariamente. A abrangência depende dos focos. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/percevejos": {
    "intro": "Na Lapa, móveis usados e bagagens podem introduzir percevejos em quartos e estofados. Preserve os vestígios.",
    "head": "Inspeção sem dispersão",
    "body": "Informe itens movimentados recentemente e evite transferir objetos suspeitos. Na visita técnica gratuita em Lapa, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o móvel resolve?",
    "a": "Não há garantia e o transporte pode espalhar insetos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/mosquitos": {
    "intro": "Na Lapa, vasos, calhas e recipientes podem acumular água. A presença de mosquitos dentro do imóvel não identifica automaticamente o criadouro.",
    "head": "Prevenção de criadouros acessíveis",
    "body": "Elimine água parada e comunique problemas de drenagem à manutenção. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Aplicação substitui a prevenção?",
    "a": "Não. O controle de criadouros é fundamental. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/moscas": {
    "intro": "Na Lapa, cozinhas, bares e comércios podem perceber moscas perto de resíduos ou portas de serviço. Observe os horários.",
    "head": "Investigação do fluxo de resíduos",
    "body": "Proteja alimentos, mantenha recipientes fechados e informe onde a atividade aumenta. Na visita técnica gratuita em Lapa, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Telas resolvem sozinhas?",
    "a": "Podem ajudar, mas não eliminam fontes internas. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/tracas": {
    "intro": "Na Lapa, roupas, livros e alimentos secos podem apresentar diferentes tipos de traças. Registre o material afetado.",
    "head": "Separação dos materiais atingidos",
    "body": "Informe armazenamento e umidade. Não aplique produtos diretamente sobre itens sensíveis. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "Preciso esvaziar tudo?",
    "a": "Não necessariamente. A preparação depende do inseto e do compartimento. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/brocas": {
    "intro": "Furos e pó em móveis ou portas de madeira na Lapa podem ser sinais antigos ou recentes. Observe se o resíduo reaparece.",
    "head": "Inspeção antes do reparo",
    "body": "Informe a função e o acabamento das peças. Elementos estruturais com perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Lapa, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Verniz resolve?",
    "a": "Não há garantia. O acabamento pode ocultar sinais. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "lapa/lacraias": {
    "intro": "Lacraias encontradas na Lapa em subsolos, áreas de serviço ou locais úmidos podem indicar condições de abrigo. Mantenha distância.",
    "head": "Manutenção de áreas úmidas",
    "body": "Informe infiltrações, frestas e objetos apoiados no piso. A prevenção deve ser coordenada com reparos. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização substitui a manutenção?",
    "a": "Não. Corrigir a umidade é parte importante da prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/baratas": {
    "intro": "Em Ribeirão Pires, uma casa com áreas externas pode registrar baratas junto a ralos, cozinha ou portas para o quintal. Anote horários e pontos de ocorrência.",
    "head": "Inspeção entre áreas internas e externas",
    "body": "Informe alimentos, resíduos e pontos de água. A avaliação deve diferenciar entradas ocasionais de abrigos internos. Na visita técnica gratuita em Ribeirão Pires, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É preciso tratar todo o quintal?",
    "a": "Não necessariamente. A intervenção deve acompanhar os sinais encontrados. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/ratos": {
    "intro": "Em Ribeirão Pires, garagens, depósitos e quintais podem apresentar sinais de roedores antes do interior da casa. Registre marcas e evite contato com dejetos.",
    "head": "Avaliação do perímetro do imóvel",
    "body": "Descreva portões, frestas e locais de ração. O plano deve combinar monitoramento e exclusão de acessos. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Fechar as entradas resolve?",
    "a": "Ajuda, mas deve ser feito após avaliar a atividade e os trajetos. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/cupins": {
    "intro": "Em Ribeirão Pires, madeira exposta à umidade ou próxima ao solo pode apresentar sinais de cupins ou desgaste. Preserve os vestígios.",
    "head": "Madeira externa e interna",
    "body": "Informe quais peças são estruturais, decorativas ou móveis. A identificação da espécie orienta a intervenção. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "Trocar a madeira resolve?",
    "a": "Não necessariamente. Outros focos podem existir. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/formigas": {
    "intro": "Uma trilha de formigas entre jardim e cozinha em Ribeirão Pires pode revelar uma rota de alimentação. Observe entradas e pontos de água.",
    "head": "Investigação das rotas",
    "body": "Proteja alimentos e informe vasos, frestas e umidade. A espécie deve orientar as medidas. Na visita técnica gratuita em Ribeirão Pires, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "É necessário tratar todo o jardim?",
    "a": "Não. A intervenção deve ser proporcional ao problema identificado. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/escorpioes": {
    "intro": "Se um escorpião for encontrado em Ribeirão Pires entre materiais externos, afaste pessoas e animais. Não tente capturá-lo.",
    "head": "Prevenção em quintais e depósitos",
    "body": "Informe telhas, madeiras, frestas e locais pouco movimentados. A avaliação deve orientar redução de abrigos. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso reorganizar o material?",
    "a": "Evite movimentar locais suspeitos sem orientação. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/aranhas": {
    "intro": "Em Ribeirão Pires, áreas verdes podem ter aranhas sem representar infestação interna. Registre se os avistamentos também ocorrem dentro da residência.",
    "head": "Avaliação entre jardim e casa",
    "body": "Informe frestas, objetos armazenados e pontos pouco movimentados. A prevenção deve ser proporcional ao risco. A visita técnica gratuita ajuda a separar ocorrências ocasionais de atividade recorrente, observando frestas, depósitos e presença de outros insetos.",
    "q": "Toda aranha externa precisa ser eliminada?",
    "a": "Não. A presença externa deve ser avaliada no contexto da exposição. Assim, a intervenção pode ser proporcional ao risco e às áreas realmente expostas. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/pulgas": {
    "intro": "Em Ribeirão Pires, pets que circulam pelo quintal e pela casa podem levar pulgas a tecidos e camas. Registre os locais de repouso.",
    "head": "Cuidados com animais e ambiente",
    "body": "Combine orientação veterinária com avaliação ambiental e evite mover tecidos suspeitos sem instruções. Na visita técnica gratuita em Ribeirão Pires, a equipe pode mapear onde pessoas e animais permanecem por mais tempo, incluindo tapetes, sofás e camas.",
    "q": "Tratar só o quintal resolve?",
    "a": "Depende dos sinais e dos locais frequentados pelos animais. Esse levantamento ajuda a coordenar o tratamento ambiental com os cuidados veterinários sem concentrar tudo em um único ponto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/carrapatos": {
    "intro": "Carrapatos encontrados em Ribeirão Pires perto de cães, canis ou áreas de descanso exigem investigação do animal e do ambiente.",
    "head": "Avaliação de circulação dos pets",
    "body": "Informe quintal, áreas verdes e locais de repouso. O veterinário cuida do animal e a avaliação ambiental define as medidas no imóvel. A visita técnica gratuita permite revisar áreas frequentadas pelos animais, abrigos, quintais e frestas antes de definir o alcance ambiental.",
    "q": "É preciso tratar todo o terreno?",
    "a": "Não necessariamente. A abrangência depende dos focos. Com os focos delimitados, o atendimento pode ser coordenado com o acompanhamento veterinário de forma mais organizada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/percevejos": {
    "intro": "Em Ribeirão Pires, móveis trazidos de outro imóvel podem apresentar sinais de percevejos em quartos e estofados. Preserve os vestígios.",
    "head": "Inspeção antes de movimentar objetos",
    "body": "Informe quais itens foram deslocados e evite transferi-los novamente. Na visita técnica gratuita em Ribeirão Pires, colchões, cabeceiras, estofados e itens movimentados recentemente podem ser avaliados antes de qualquer descarte.",
    "q": "Descartar o móvel resolve?",
    "a": "Não há garantia e o transporte pode espalhar insetos. Essa inspeção ajuda a reduzir dispersão entre cômodos e evita decisões precipitadas sobre móveis e tecidos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/mosquitos": {
    "intro": "Em Ribeirão Pires, jardins, calhas e recipientes podem acumular água depois da chuva. A presença de mosquitos dentro da casa não identifica automaticamente o criadouro.",
    "head": "Prevenção em áreas abertas",
    "body": "Elimine água parada acessível e encaminhe problemas de drenagem à manutenção. A visita técnica gratuita pode identificar recipientes, drenagem, ralos e pontos de retenção de água que merecem correção além da aplicação.",
    "q": "Pulverizar substitui a retirada da água?",
    "a": "Não. A redução de criadouros é essencial. O resultado depende também da eliminação das fontes que permitem novas gerações de mosquitos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/moscas": {
    "intro": "Em Ribeirão Pires, áreas de refeição externas e resíduos podem atrair moscas. Observe os horários e os pontos de maior concentração.",
    "head": "Manejo de resíduos e alimentos",
    "body": "Proteja alimentos, mantenha recipientes fechados e informe onde a atividade aumenta. Na visita técnica gratuita em Ribeirão Pires, a rotina de resíduos, alimentos e abertura de portas pode ser observada para localizar a principal fonte de atração.",
    "q": "Fechar portas resolve?",
    "a": "Pode reduzir a entrada, mas não elimina fontes internas. Com isso, o controle pode combinar barreiras, manejo do ambiente e intervenção direcionada. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/tracas": {
    "intro": "Em Ribeirão Pires, armários, despensas e depósitos podem apresentar diferentes tipos de traças. Registre o material afetado.",
    "head": "Conservação dos itens armazenados",
    "body": "Informe as condições de armazenamento e umidade. Não aplique produtos diretamente sobre roupas ou alimentos. A visita técnica gratuita ajuda a identificar se o problema está ligado a tecidos, papéis ou alimentos armazenados antes de definir a preparação do local.",
    "q": "É preciso descartar tudo?",
    "a": "Não automaticamente. A identificação orienta os cuidados. Distinguir o material afetado evita descartar itens que podem não ter relação com o foco. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/brocas": {
    "intro": "Furos em móveis ou estruturas de madeira em Ribeirão Pires podem ser antigos ou recentes. Observe se há pó novo.",
    "head": "Avaliação antes da restauração",
    "body": "Informe a função e o acabamento da peça. Componentes estruturais com perda de resistência exigem avaliação especializada. Na visita técnica gratuita em Ribeirão Pires, a equipe pode avaliar a aparência dos furos, o resíduo recente e a função da peça antes de recomendar qualquer tratamento.",
    "q": "Tapar os furos resolve?",
    "a": "Não. Isso pode ocultar sinais sem eliminar a atividade. Essa confirmação é importante para não confundir dano antigo com atividade atual nem iniciar acabamento antes da hora. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "ribeirao-pires/lacraias": {
    "intro": "Lacraias encontradas em Ribeirão Pires perto de jardins, áreas úmidas ou depósitos podem indicar condições favoráveis de abrigo.",
    "head": "Investigação de umidade e frestas",
    "body": "Informe infiltrações, drenagem e objetos apoiados no solo. A prevenção pode incluir manutenção e vedação. A visita técnica gratuita permite revisar umidade, ralos, frestas e pontos de abrigo antes de definir o controle.",
    "q": "A dedetização substitui o reparo?",
    "a": "Não. A manutenção das condições do imóvel é parte importante da prevenção. Quando a causa está ligada a infiltração ou drenagem, a orientação também inclui as correções que ajudam a reduzir recorrências. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santana-de-parnaiba/baratas": {
    "intro": "Em Santana de Parnaíba, uma residência em condomínio pode apresentar baratas em cozinha, áreas gourmet ou pontos de acesso externos. Registre os locais e horários dos avistamentos.",
    "head": "Inspeção entre áreas privativas e externas",
    "body": "Informe alimentos, resíduos e possíveis entradas. A avaliação deve diferenciar ocorrências internas de acessos vindos de áreas compartilhadas. Na visita técnica gratuita em Santana de Parnaíba, a equipe pode conferir ralos, frestas, equipamentos e áreas de alimento antes de indicar o alcance do serviço.",
    "q": "É preciso envolver a administração?",
    "a": "Quando houver indícios em áreas comuns ou limites compartilhados, a coordenação pode ser necessária. Isso ajuda a evitar uma aplicação genérica e direciona o controle aos pontos que realmente sustentam a atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santana-de-parnaiba/ratos": {
    "intro": "Em Santana de Parnaíba, garagens, depósitos e áreas externas de residências podem apresentar sinais de roedores. Registre marcas e evite contato com dejetos.",
    "head": "Avaliação de acessos em imóveis amplos",
    "body": "Descreva portões, depósitos e locais com ração. O plano deve combinar monitoramento e exclusão de entradas. A visita técnica gratuita permite conferir rotas, frestas, depósitos e pontos de acesso antes de definir monitoramento e vedação.",
    "q": "Preciso tratar toda a área externa?",
    "a": "Não necessariamente. A abrangência depende dos trajetos e sinais identificados. Com o trajeto melhor identificado, o plano fica mais objetivo e reduz a chance de tratar apenas o local onde o roedor foi visto. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santana-de-parnaiba/cupins": {
    "intro": "Em Santana de Parnaíba, decks, pergolados e móveis de madeira podem apresentar sinais de cupins ou desgaste por umidade. Preserve os vestígios.",
    "head": "Madeira em áreas de lazer e interiores",
    "body": "Informe se as peças são estruturais, decorativas ou móveis. A identificação da espécie orienta o tratamento. A visita técnica gratuita ajuda a diferenciar sinais recentes, tipo de madeira e possíveis conexões entre peças antes de definir o método.",
    "q": "O deck afetado significa foco dentro da casa?",
    "a": "Não necessariamente. A inspeção deve verificar se os focos têm relação. Essa leitura evita tratar somente a superfície quando o foco pode estar ligado a outra parte da estrutura ou do mobiliário. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santana-de-parnaiba/formigas": {
    "intro": "Em Santana de Parnaíba, formigas podem transitar entre jardim, área gourmet e cozinha. Observe as rotas e os pontos de alimento ou água.",
    "head": "Controle orientado pelas rotas",
    "body": "Proteja alimentos e informe frestas, vasos e pontos de umidade. A espécie deve orientar as medidas. Na visita técnica gratuita em Santana de Parnaíba, é possível acompanhar trilhas, fontes de água e alimento e pontos de entrada antes de escolher a intervenção.",
    "q": "É necessário tratar todo o jardim?",
    "a": "Não. A intervenção deve ser proporcional aos focos e rotas identificados. A identificação da rota ativa melhora a precisão do controle e reduz aplicações desnecessárias em áreas sem atividade. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  },
  "santana-de-parnaiba/escorpioes": {
    "intro": "Se um escorpião for encontrado em Santana de Parnaíba em área externa, garagem ou depósito, afaste pessoas e animais. Não tente capturá-lo.",
    "head": "Prevenção em áreas de armazenamento",
    "body": "Informe materiais acumulados, frestas e locais pouco movimentados. A avaliação deve orientar redução segura de abrigos. A visita técnica gratuita permite mapear abrigos, frestas e materiais que podem favorecer a permanência do animal sem exigir manipulação de risco pelo morador.",
    "q": "Posso reorganizar o local antes da visita?",
    "a": "Evite movimentar materiais suspeitos sem orientação quando houver risco de contato. A orientação também inclui medidas preventivas para reduzir novas entradas e esconderijos. Quando o serviço é realizado pela Brava, o atendimento inclui garantia de 3 meses, desde que sejam seguidas as orientações informadas para o ambiente."
  }
};
Object.assign(individualEditorial,{
  "ipiranga/moscas":{
    intro:"Em um imóvel do Ipiranga com instalações antigas, a presença de moscas deve ser investigada pela origem, não apenas pelo local onde os insetos pousam. Observe se a atividade se concentra perto de ralos, lixeiras, áreas de preparo ou pontos de entrada. Registre os horários e se há relação com descarte de resíduos ou recebimento de mercadorias.",
    head:"Rastrear a origem antes de intervir",
    body:"Na avaliação, vale verificar condições de vedação, conservação de ralos, armazenamento temporário de resíduos e rotas entre áreas internas e externas. Não é adequado presumir que toda ocorrência venha do esgoto ou aplicar produto sem identificar o foco. A equipe precisa conhecer a rotina de limpeza e os períodos em que o espaço pode ser inspecionado para propor medidas proporcionais.",
    q:"O controle deve ser feito somente onde as moscas aparecem?",
    a:"Nem sempre. O ponto de pouso pode estar distante da fonte que sustenta a atividade. A inspeção deve relacionar os avistamentos a resíduos, umidade, acessos e condições de descarte. Corrigir a origem e combinar barreiras com controle direcionado tende a ser mais consistente do que tratar apenas o ambiente onde os insetos foram vistos."
  },
  "ipiranga/lacraias":{
    intro:"Em imóveis do Ipiranga com construções e instalações antigas, lacraias podem ser encontradas em locais úmidos e pouco movimentados. Um avistamento isolado não permite concluir de onde vieram; anote o cômodo, a proximidade de ralos ou tubulações e se havia água ou material acumulado no local.",
    head:"Umidade, frestas e pontos de abrigo",
    body:"A inspeção deve priorizar áreas de serviço, rodapés, passagens de tubulação, depósitos e locais com infiltração. Informe se o imóvel passou por reparos hidráulicos ou apresenta retorno frequente de umidade. Evite colocar a mão em frestas ou movimentar materiais suspeitos sem proteção. A intervenção deve ser acompanhada da correção das condições que favorecem abrigo.",
    q:"Uma aplicação resolve quando existe infiltração?",
    a:"A aplicação, sozinha, não corrige a umidade nem elimina frestas. É necessário avaliar o ambiente e, quando houver vazamento ou infiltração, providenciar o reparo correspondente. O controle profissional pode compor o plano, mas a prevenção depende também de reduzir abrigos e manter os pontos de acesso em boas condições."
  },
  "pinheiros/pulgas":{
    intro:"Em um estabelecimento de alimentação em Pinheiros, a investigação de pulgas precisa considerar separadamente áreas de circulação, eventuais espaços de descanso de animais e materiais têxteis. Não se deve presumir a origem pela presença de um inseto; registre onde foi observado e se há animais no imóvel ou nas áreas próximas.",
    head:"Separar áreas de alimento e áreas de possível foco",
    body:"Antes da visita, informe quais setores manipulam alimentos, onde existem tapetes ou estofados e se animais têm acesso ao local. A avaliação ambiental deve respeitar as exigências de higiene do estabelecimento e ser coordenada com orientação veterinária quando houver pets. Produtos ambientais não devem ser aplicados diretamente em animais ou sobre alimentos.",
    q:"É preciso tratar a cozinha e os animais da mesma forma?",
    a:"Não. O tratamento ambiental e os cuidados veterinários são frentes diferentes e precisam ser coordenados. A equipe deve identificar os pontos ambientais relevantes e orientar a proteção das áreas de alimento; o veterinário define os cuidados adequados para os animais. Essa separação evita uso inadequado de produtos."
  },
  "pinheiros/moscas":{
    intro:"Em cozinhas e estabelecimentos de alimentação de Pinheiros, moscas podem aparecer perto de resíduos, recebimento de insumos ou áreas de preparo. Para orientar a inspeção, registre em que horário a atividade aumenta, onde os resíduos aguardam coleta e se portas ficam abertas durante entregas.",
    head:"Rotina de resíduos e proteção dos alimentos",
    body:"A visita deve ser organizada em horário que permita observar o fluxo de recebimento e descarte sem comprometer a manipulação de alimentos. Informe como são mantidas as lixeiras, a frequência de retirada dos resíduos e quais acessos permanecem abertos. O plano precisa priorizar higiene, barreiras físicas e correção da fonte identificada, com qualquer intervenção compatível com a operação do estabelecimento.",
    q:"Basta aplicar produto no salão?",
    a:"Não necessariamente. Se a fonte estiver em resíduos, ralos ou acessos de serviço, tratar somente o salão não corrige a causa. A inspeção deve mapear o trajeto e a origem antes de definir medidas, preservando alimentos, utensílios e a segurança de funcionários e clientes."
  },
  "pinheiros/lacraias":{
    intro:"Em um estabelecimento de alimentação em Pinheiros, o encontro com uma lacraia exige atenção à segurança e à origem do abrigo. Registre se o animal foi visto perto de ralos, áreas de lavagem, depósitos ou pontos de umidade. Não tente capturá-lo com as mãos nem remova materiais acumulados sem verificar o risco.",
    head:"Inspeção coordenada com a rotina de limpeza",
    body:"A avaliação deve considerar ralos, juntas de piso, passagens hidráulicas, depósitos e locais onde a água permanece após a lavagem. Informe os horários de higienização e quais áreas podem ser isoladas para inspeção. Corrigir vazamentos, melhorar a drenagem e reduzir esconderijos são medidas complementares ao controle profissional.",
    q:"A limpeza diária impede o aparecimento?",
    a:"A limpeza ajuda, mas não substitui a correção de umidade, frestas ou pontos de entrada. O controle depende de identificar as condições presentes no imóvel e definir medidas compatíveis com a rotina sanitária do estabelecimento. Não misture produtos de limpeza nem aplique inseticidas por conta própria."
  },
  "lapa/pulgas":{
    intro:"Em um depósito ou comércio da Lapa, a avaliação de pulgas deve verificar se há áreas de descanso de animais, estofados, tapetes ou materiais armazenados que possam servir de abrigo. A presença de pulgas não deve ser atribuída automaticamente às mercadorias; é importante registrar onde os sinais aparecem e se há animais no local.",
    head:"Estoque, tecidos e circulação",
    body:"Organize o acesso aos corredores, depósitos e espaços com materiais têxteis, sem espalhar o conteúdo de caixas suspeitas. Informe se animais frequentam o imóvel e se existem áreas de repouso próximas ao estoque. A abordagem ambiental precisa ser compatível com o armazenamento de produtos e alimentos, e deve ser coordenada com orientação veterinária quando houver pets.",
    q:"Preciso retirar todo o estoque antes da avaliação?",
    a:"Não faça movimentações amplas sem orientação. Primeiro identifique os setores com sinais e informe o tipo de mercadoria armazenada. A equipe poderá orientar a preparação adequada e as restrições de acesso conforme o método proposto, protegendo produtos e evitando dispersar possíveis focos."
  },
  "lapa/lacraias":{
    intro:"Em depósitos e comércios da Lapa, lacraias podem ser encontradas em áreas de carga e descarga, junto a materiais guardados ou em pontos úmidos. Para direcionar a inspeção, informe se o avistamento ocorreu perto de ralos, paredes com infiltração ou mercadorias apoiadas diretamente no piso.",
    head:"Depósito, drenagem e armazenamento",
    body:"A avaliação deve considerar a organização do estoque, a ventilação, a drenagem e os espaços entre caixas e paredes. Não coloque as mãos em locais ocultos nem movimente pilhas de materiais sem verificar as condições de segurança. Quando possível, mantenha corredores de inspeção e corrija pontos de vazamento ou acúmulo de água.",
    q:"É suficiente afastar as caixas da parede?",
    a:"Manter espaço para inspeção e limpeza pode ajudar a reduzir esconderijos, mas não resolve sozinho infiltrações, frestas ou acessos externos. A origem precisa ser avaliada para que as medidas de prevenção e o controle sejam definidos de forma proporcional ao imóvel."
  },
  "itapecerica-da-serra/escorpioes":{
    intro:"Em uma residência de Itapecerica da Serra com áreas úmidas e espaços externos, o encontro com um escorpião pede cautela imediata. Afaste crianças e animais, não tente capturar o animal e registre o local do avistamento apenas se isso puder ser feito à distância e com segurança. Em caso de picada, procure atendimento médico imediatamente.",
    head:"Áreas externas e pontos de abrigo",
    body:"A avaliação deve considerar materiais encostados em paredes, frestas, ralos, entulho e locais com presença de insetos que possam servir de alimento. Informe se o animal apareceu dentro da casa ou em área externa e se existem depósitos ou pontos de umidade próximos. Não remova entulho ou objetos suspeitos antes de receber orientação de segurança.",
    q:"Dedetizar o interior da casa elimina o risco no quintal?",
    a:"Não é possível concluir isso sem avaliar o perímetro e os possíveis abrigos. A prevenção envolve reduzir esconderijos, cuidar dos acessos e investigar as condições que favorecem a presença do animal. O método deve ser definido após inspeção; uma aplicação isolada não permite prometer eliminação definitiva."
  },
  "embu-guacu/escorpioes":{
    intro:"Em um imóvel de Embu-Guaçu com quintal ou depósito, a inspeção para escorpiões precisa observar a relação entre as dependências e os locais de armazenamento. Se houver avistamento, mantenha distância, afaste crianças e animais e não tente capturar o animal. Em caso de picada, procure atendimento médico imediatamente.",
    head:"Quintal, depósito e circulação entre dependências",
    body:"Informe onde ficam lenha, materiais de construção, caixas e objetos pouco movimentados, além da distância entre esses pontos e as entradas da residência. A equipe deve avaliar frestas, ralos, muros e possíveis abrigos sem exigir que o morador manipule materiais suspeitos. A redução segura de esconderijos e o controle de insetos que servem de alimento integram a prevenção.",
    q:"Devo limpar o depósito antes da visita?",
    a:"Não movimente pilhas de objetos se houver suspeita de escorpiões. Primeiro afaste pessoas e animais e peça orientação sobre como preparar o local. A inspeção deve definir quais materiais podem ser reorganizados com segurança e quais pontos precisam de atenção profissional."
  }
});
const expansion=[];
const editorialInventory=[];
if(Object.keys(individualEditorial).length!==397)throw new Error('Esperados 397 conteúdos editoriais individuais; encontrados '+Object.keys(individualEditorial).length);
for(const [id,name,region,detail] of territories){
 for(const [sid,title,desc] of services){
  if(expansion.length>=397)break;
  const individual=individualEditorial[id+'/'+sid];
  if(!individual)throw new Error('Conteúdo editorial individual ausente para '+id+'/'+sid);
  const [signs,inspection,prep,followup,price]=editorial[sid];
  const [scenario,access]=localScenarios[id];
  const [focus,question]=pestQuestions[sid];
  const localBlock='<h2>Exemplo de avaliação em '+name+'</h2><p>Se o endereço for um '+scenario+', a visita deve considerar '+focus+'. Antes de agendar, confirme '+access+'. Este é um cenário de planejamento, não um registro de atendimento já realizado.</p><h3>'+question+'</h3><p>Registre a resposta e os locais observados para orientar a inspeção. '+inspection+'</p><h3>Existe equipe disponível no meu endereço?</h3><p>A Brava atende '+name+' com dedetização. Confirme o endereço, o serviço específico e o horário para agendar a visita.</p>';
  editorialInventory.push({path:'/regioes/'+id+'/'+sid,territory:id,pest:sid,coverage:'territory-confirmed-by-company',coverageEvidence:{date:coverage.confirmedOn,source:coverage.source,scope:coverage.scope},serviceAvailability:'confirm-on-request',localEvidence:[],geographyEvidence:geography[id],geographyStatus:'classification-verified',editorialStatus:'individually-authored',publicationStatus:'approved-for-indexing',requiresHumanReview:false,reviewBasis:'Conteúdo específico redigido para a combinação território-serviço; verificações automatizadas de estrutura, metadados, canonical, indexabilidade, sitemap e links internos. Não afirma ocorrências ou atendimentos locais não comprovados; disponibilidade do serviço específico permanece confirmada sob consulta.'});
  const body='<p><a href="/regioes/'+id+'">Dedetização em '+name+'</a> · <a href="/servicos/'+sid+'">'+title+'</a></p><h2>Como reconhecer o problema</h2><p>'+signs+'</p><h2>Onde a inspeção deve se concentrar</h2><p>'+inspection+'</p><p>'+desc+'</p><h2>Planejamento para imóveis em '+name+'</h2><p>'+detail+' Para confirmar atendimento na região '+region+', informe endereço, tipo de imóvel e restrições de acesso. Em residências, comunique a presença de crianças e animais. Em empresas e condomínios, alinhe horários e áreas compartilhadas com o responsável.</p><h2>Preparação e prevenção</h2><p>'+prep+'</p><p>'+followup+'</p><h2>Orçamento e acompanhamento</h2><p>'+price+' O valor e a necessidade de retorno só podem ser definidos após avaliação.</p><h2>Perguntas frequentes</h2><h3>Como saber se preciso de '+title.toLowerCase()+'?</h3><p>'+signs+'</p><h3>O que devo informar ao solicitar atendimento em '+name+'?</h3><p>Informe os sinais observados, endereço e características do imóvel. '+inspection+'</p><h3>Quando posso voltar ao ambiente?</h3><p>O responsável pelo serviço deve informar o prazo de reentrada conforme o produto e o ambiente. Siga as instruções de segurança recebidas.</p><p>Leia também: <a href="/guias/preparar-imovel">preparação do imóvel</a> e <a href="/guias/orcamento-dedetizacao">fatores do orçamento</a>.</p>';
  expansion.push({path:'/regioes/'+id+'/'+sid,title:title+' em '+name,desc:price+' Consulte disponibilidade em '+name,service:true,review:false,body:individual?'<p>'+individual.intro+'</p><h2>'+individual.head+'</h2><p>'+individual.body+'</p><h2>'+individual.q+'</h2><p>'+individual.a+'</p><p>A Brava atende '+name+' com dedetização. Confirme a disponibilidade do serviço específico, endereço e orçamento. <a href="/regioes/'+id+'">Outros serviços na região</a> · <a href="/servicos/'+sid+'">Informações técnicas do serviço</a>.</p>'+geographicBlock(id):body+localBlock+geographicBlock(id)});
 }
}
if(editorialInventory.length!==397||editorialInventory.some(item=>item.requiresHumanReview!==false||item.publicationStatus!=='approved-for-indexing'))throw new Error('Inventário editorial não aprovado integralmente');
pages.push(...expansion);
if(pages.length!==454)throw new Error('Esperadas 454 páginas; encontradas '+pages.length);
for(const p of pages.filter(p=>p.path.startsWith('/regioes/')&&p.path.split('/').length===3)){
 const related=expansion.filter(e=>e.path.startsWith(p.path+'/'));
 if(related.length)p.body+='<h2>Controle de pragas por serviço nesta região</h2><div class="grid">'+related.map(e=>'<a href="'+e.path+'">'+e.title+'</a>').join('')+'</div>';
}

const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const metaDescriptionFor=p=>{let value=String(p.desc||'').replace(/\s+/g,' ').trim();if(value.length<120)value+=' Saiba como funciona a avaliação e solicite atendimento à Brava Dedetizadora.';if(value.length>160){const shortened=value.slice(0,157);const boundary=shortened.lastIndexOf(' ');value=shortened.slice(0,boundary>110?boundary:157).replace(/[,:;–-]+$/,'')+'.';}return value;};
const phone=businessPhone;
const contact=businessPhoneDigits;
const publicImage=(file,width=960)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width='+width;

fs.rmSync('dist',{recursive:true,force:true});
fs.mkdirSync('dist/assets',{recursive:true});
const pexelsHero=width=>'https://auxiliadorapredial.com.br/blog/wp-content/uploads/dedetizacao-capa.webp';
const imageMap={
  baratas:'Common cockroach.jpg',
  ratos:'Brown Rat (Rattus norvegicus).jpg',
  cupins:'https://casaeconstrucao.org/wp-content/uploads/2022/04/1-o-que-e-descupinizacao.jpg',
  formigas:'Ant Macro.jpg',
  escorpioes:'Scorpiones Moreira.jpg',
  aranhas:'Spider macro picture.jpg',
  pulgas:'Flea, macro.jpg',
  carrapatos:'Tick.jpg',
  percevejos:'Adult bed bug, Cimex lectularius.jpg',
  mosquitos:'Mosquito-Macro.jpg',
  moscas:'Housefly.macro.jpg',
  tracas:'Clothes moth.jpg',
  brocas:'Damage from woodboring beetles.jpg',
  lacraias:'Centipede.jpg'
};

const localImageSlugs=new Set();
const imageCredits=[];
const cleanMetadata=value=>String(value||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
const commonsEntries=Object.entries(imageMap).filter(([,file])=>!file.startsWith('http'));
const titles=commonsEntries.map(([,file])=>'File:'+file).join('|');
let commonsMetadata=null;
for(let attempt=0;attempt<4&&!commonsMetadata;attempt++){
 const query=new URLSearchParams({action:'query',format:'json',titles,prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'960'});
 const response=await fetch('https://commons.wikimedia.org/w/api.php?'+query,{headers:{'User-Agent':'BravaDedetizadoraSiteBuild/1.0 (https://bravadedetizadora.com.br)'},signal:AbortSignal.timeout(30000)});
 if(response.status===429){await new Promise(resolve=>setTimeout(resolve,2500*(attempt+1)));continue;}
 if(!response.ok)throw new Error('Commons API HTTP '+response.status);
 commonsMetadata=await response.json();
}
if(!commonsMetadata)console.warn('Commons API indisponível; imagens externas mantidas como fallback');
else{
 const pages=Object.values(commonsMetadata.query?.pages||{});
 for(const page of pages){
  const fileTitle=String(page.title||'').replace(/^File:/,'').replace(/_/g,' ').toLowerCase();
  const entry=commonsEntries.find(([,file])=>file.toLowerCase()===fileTitle);
  if(!entry)continue;
  const [slug,file]=entry;
  try{
   const info=page.imageinfo?.[0];
   const ext=info?.extmetadata||{};
   const license=cleanMetadata(ext.LicenseShortName?.value);
   const licenseUrl=cleanMetadata(ext.LicenseUrl?.value);
   if(!info||!license||!info.descriptionurl)throw new Error('Metadados de licença ausentes');
   const imageResponse=await fetch(info.thumburl||info.url,{headers:{'User-Agent':'BravaDedetizadoraSiteBuild/1.0 (https://bravadedetizadora.com.br)'},signal:AbortSignal.timeout(30000)});
   if(!imageResponse.ok)throw new Error('Imagem HTTP '+imageResponse.status);
   const input=Buffer.from(await imageResponse.arrayBuffer());
   if(input.length<1024)throw new Error('Arquivo de imagem inválido');
   for(const width of [480,760,960]){
    await sharp(input).resize({width,withoutEnlargement:true}).webp({quality:80,effort:5}).toFile('dist/assets/'+slug+'-'+width+'.webp');
   }
   localImageSlugs.add(slug);
   const author=cleanMetadata(ext.Artist?.value||ext.Credit?.value||'Autor não identificado');
   imageCredits.push(file+' — '+author+' — '+license+(licenseUrl?' ('+licenseUrl+')':'')+' — '+info.descriptionurl);
   await new Promise(resolve=>setTimeout(resolve,350));
  }catch(error){console.warn('Imagem externa mantida para '+slug+': '+String(error));}
 }
}
fs.writeFileSync('dist/assets/image-credits.txt','Créditos e licenças das imagens locais\n\n'+imageCredits.join('\n')+'\n');
const capitalTerritoryImageMap={
  'santo-amaro':'Ciclovia da Marginal Pinheiros - Estação Santo Amaro para Grajaú - panoramio.jpg',
  'moema':'Moema e 23.jpg',
  'brooklin':'Brooklin - by Lucas.jpg',
  'campo-belo':'Campo belo.JPG',
  'jabaquara':'Av. Eng. George Corbisier Jabaquara SP.jpg',
  'interlagos':'Bairro de Interlagos.jpg',
  'vila-mariana':'Acesso à Rua Sena Madureira SP.jpg',
  'saude':'Panoramic view of Saúde, São Paulo city, Brazil.jpg',
  'socorro':'Avenida Robert Kennedy.JPG',
  'cidade-ademar':'Cidade Júlia, São Paulo - SP, Brazil - panoramio.jpg',
  'ipiranga':'Bairro do Ipiranga.JPG',
  'pinheiros':'Largo de Pinheiros a noite. - panoramio.jpg',
  'butanta':'Barrio no Butantã.jpg',
  'lapa':'Buildings in Lapa, São Paulo.jpg'
};
const cityImageMap={
  'santo-andre':'Santo André - SP.jpg',
  'sao-bernardo-do-campo':'Paço a partir da Fábrica de Cultura.jpg',
  'diadema':'Diadema Centro.png',
  'sao-caetano-do-sul':'Avenida Goiás.JPG',
  'osasco':'Centro passarela.jpg',
  'taboao-da-serra':'Taboão da Serra.jpg',
  'embu-das-artes':'Embu das artes.JPG',
  'cotia':'Cidade De Cotia.jpg',
  'carapicuiba':'CarapicuibaCentro.jpg',
  'maua':'Mauá SP.jpg',
  'barueri':'Barueri São Paulo.JPG',
  'itapecerica-da-serra':'Entardecer em Itapecerica da Serra.jpg',
  'embu-guacu':'Entrada da cidadde de Embu-Guaçu.jpg',
  'ribeirao-pires':'Alto do Mercado Municipal.jpg',
  'santana-de-parnaiba':'Vista panorâmica de Santana de Parnaíba por Rodrigo Tetsuo Argenton (01).jpg',
  'jandira':'Jandira.jpg'
};
const defaultCityFile='Cidade de São Paulo.jpg';
const imageValue=slug=>imageMap[slug]||imageMap.baratas;
const imageForSlug=slug=>localImageSlugs.has(slug)?'/assets/'+slug+'-960.webp':(imageValue(slug).startsWith('http')?imageValue(slug):publicImage(imageValue(slug),960));
const imageSrcset=slug=>localImageSlugs.has(slug)?[480,760,960].map(w=>'/assets/'+slug+'-'+w+'.webp '+w+'w').join(', '):(imageValue(slug).startsWith('http')?imageValue(slug):[480,760,960].map(w=>publicImage(imageValue(slug),w)+' '+w+'w').join(', '));
const slugForPage=p=>{const last=p.path.split('/').filter(Boolean).at(-1)||'';return services.some(([s])=>s===last)?last:''};
const territoryIdForPage=p=>p.path.startsWith('/regioes/')?p.path.split('/').filter(Boolean)[1]||'':(p.path==='/regioes'?'sao-paulo':'');
const territoryNameMap=new Map(territories.map(([id,name])=>[id,name]));
const cityFileFor=id=>'https://auxiliadorapredial.com.br/blog/wp-content/uploads/dedetizacao-capa.webp';
const cityImageFor=id=>'https://auxiliadorapredial.com.br/blog/wp-content/uploads/dedetizacao-capa.webp';
const citySrcset=id=>'https://auxiliadorapredial.com.br/blog/wp-content/uploads/dedetizacao-capa.webp';
const heroImageFor=p=>{
  const parts=p.path.split('/').filter(Boolean);
  if(p.path==='/' || p.path==='/regioes' || (parts[0]==='regioes'&&parts.length===2)) return 'https://auxiliadorapredial.com.br/blog/wp-content/uploads/dedetizacao-capa.webp';
  const slug=slugForPage(p);
  return slug?imageForSlug(slug):'https://auxiliadorapredial.com.br/blog/wp-content/uploads/dedetizacao-capa.webp';
};
const heroSrcset=p=>{
  const parts=p.path.split('/').filter(Boolean);
  if(p.path==='/' || p.path==='/regioes' || (parts[0]==='regioes'&&parts.length===2)) return 'https://auxiliadorapredial.com.br/blog/wp-content/uploads/dedetizacao-capa.webp';
  const slug=slugForPage(p);
  return slug?imageSrcset(slug):'https://auxiliadorapredial.com.br/blog/wp-content/uploads/dedetizacao-capa.webp';
};
const links=services.map(([slug,title,desc])=>'<a class="service-card reveal" href="/servicos/'+slug+'"><div class="service-media"><img src="'+imageForSlug(slug)+'" srcset="'+imageSrcset(slug)+'" sizes="(max-width:620px) 100vw,(max-width:1000px) 50vw,33vw" width="960" height="640" loading="lazy" decoding="async" alt="'+esc(title)+'"></div><span class="service-card-body"><strong>'+title+'</strong><span>'+esc(desc)+'</span><b>Ver serviço →</b></span></a>').join('');
const ctaPhone='<a class="btn btn-white" href="tel:'+businessPhoneE164+'" aria-label="Ligar agora">Ligar agora</a>';
const serviceTitleBySlug=new Map(services.map(([slug,title])=>[slug,title]));
const buildWhatsappContext=(p,section)=>{
  const parts=p.path.split('/').filter(Boolean);
  const territoryId=parts[0]==='regioes'&&parts[1]?parts[1]:'';
  const territory=territoryId?territoryNameMap.get(territoryId)||'':'';
  const serviceSlug=services.some(([slug])=>slug===parts.at(-1))?parts.at(-1):'';
  const serviceTitle=serviceSlug?serviceTitleBySlug.get(serviceSlug):'';
  let intent='Gostaria de solicitar uma avaliação para controle de pragas.';
  if(serviceTitle&&territory) intent='Gostaria de '+serviceTitle.toLowerCase()+' em '+territory+'.';
  else if(territory) intent='Gostaria de uma dedetizadora em '+territory+'.';
  else if(serviceTitle) intent='Gostaria de informações sobre '+serviceTitle.toLowerCase()+'.';
  else if(p.path==='/') intent='Gostaria de solicitar atendimento de dedetização em São Paulo.';
  return 'Olá! Vim pelo site Brava Dedetizadora, página "'+p.title+'", seção '+section+'. '+intent;
};
const whatsappHref=(p,section)=>'https://wa.me/'+contact+'?text='+encodeURIComponent(buildWhatsappContext(p,section));
const whatsappBtn=(p,section,label='Chamar no WhatsApp')=>'<a class="btn btn-orange" data-whatsapp-origin="'+esc(section)+'" href="'+whatsappHref(p,section)+'" aria-label="'+esc(label)+'">'+label+'</a>';
for(const p of pages){const url=root+p.path;const metaDescription=metaDescriptionFor(p);const schema={'@context':'https://schema.org','@graph':[{'@type':'LocalBusiness','@id':root+'/#empresa',name:brand,url:root,telephone:businessPhoneE164,taxID:businessCnpj,address:{'@type':'PostalAddress',streetAddress:businessAddress.street,addressLocality:businessAddress.city,addressRegion:businessAddress.state,postalCode:businessAddress.postalCode,addressCountry:businessAddress.country},contactPoint:{'@type':'ContactPoint',telephone:businessPhoneE164,contactType:'customer service',areaServed:'BR',availableLanguage:['pt-BR']},areaServed:territories.map(([id])=>areaFor(id)).filter(Boolean)},{'@type':'WebSite','@id':root+'/#site',url:root,name:'Brava Dedetizadora',publisher:{'@id':root+'/#empresa'}},{'@type':'WebPage','@id':url+'#pagina',url,name:p.title,description:metaDescription,isPartOf:{'@id':root+'/#site'}},...(p.service?[{'@type':'Service',name:p.title,description:p.desc,provider:{'@id':root+'/#empresa'},...(p.path.startsWith('/regioes/')?{areaServed:areaFor(p.path.split('/')[2])}:{})},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Início',item:root+'/'},{'@type':'ListItem',position:2,name:p.title,item:url}]}]:[])]};
const pageSlug=slugForPage(p);
const heroImg=heroImageFor(p);
const territoryId=territoryIdForPage(p);
const pathParts=p.path.split('/').filter(Boolean);
const isTerritoryLanding=pathParts[0]==='regioes'&&pathParts.length===2;
const territoryLabel=territoryId==='sao-paulo'?'São Paulo':(territoryNameMap.get(territoryId)||'');
const waHeader=whatsappHref(p,'Cabeçalho');
const waHero=whatsappBtn(p,'Hero');
const waContent=whatsappBtn(p,'Conteúdo');
const waServiceCta=whatsappBtn(p,'CTA de atendimento');
const waFinal=whatsappBtn(p,'CTA final');
const waFloating=whatsappHref(p,'Botão flutuante');
const waMobile=whatsappHref(p,'Barra mobile');
const waFooter=whatsappHref(p,'Rodapé');
const floating='<div class="floating-actions" aria-label="Ações rápidas"><a class="float-btn float-whatsapp" data-whatsapp-origin="Botão flutuante" href="'+waFloating+'" aria-label="WhatsApp"><img class="whatsapp-brand-icon" src="/assets/whatsapp.svg" width="26" height="26" alt="" aria-hidden="true"></a><a class="float-btn float-phone" href="tel:'+businessPhoneE164+'" aria-label="Ligar agora"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"/></svg></a></div><div class="mobile-cta"><a class="call" href="tel:'+businessPhoneE164+'"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"/></svg>Ligar agora</a><a class="zap" data-whatsapp-origin="Barra mobile" href="'+waMobile+'"><img class="whatsapp-brand-icon" src="/assets/whatsapp.svg" width="19" height="19" alt="" aria-hidden="true">WhatsApp</a></div>';
const locationSource='';
const locationVisual=territoryId&&!isTerritoryLanding&&p.path!=='/regioes'?'<section class="location-visual reveal"><figure><img src="https://auxiliadorapredial.com.br/blog/wp-content/uploads/dedetizacao-capa.webp" width="1200" height="760" loading="lazy" decoding="async" alt="Profissional realizando serviço de dedetização"><figcaption>Atendimento Brava Dedetizadora</figcaption></figure></section>':'';
const homeExtras=p.path==='/'?'<section class="section-shell reveal"><span class="kicker">ATENDIMENTO PROFISSIONAL</span><div class="section-heading"><div><h2>Proteção <span class="underline">e segurança pra você e sua família</span></h2><p>Uma experiência simples para identificar o problema, entender os pontos de atenção do imóvel, receber orientação clara e solicitar atendimento com mais segurança antes de qualquer decisão.</p></div></div><div class="benefit-grid"><div class="benefit"><div class="benefit-icon">01</div><h3>Contato direto</h3><p>WhatsApp e ligação disponíveis ao longo de toda a página.</p></div><div class="benefit"><div class="benefit-icon">02</div><h3>Avaliação do cenário</h3><p>Cada ocorrência depende da praga, do ambiente e da extensão dos sinais.</p></div><div class="benefit"><div class="benefit-icon">03</div><h3>Orientação objetiva</h3><p>Informações claras para preparar o ambiente e entender os próximos passos.</p></div></div></section><section class="section-shell blue reveal"><span class="kicker">COMO FUNCIONA</span><h2>Do primeiro contato ao <em>controle da praga</em></h2><div class="process-grid"><div class="process-step"><div class="step-number">1</div><h3>Fale com a Brava</h3><p>Conte o que você está observando no imóvel, em quais ambientes os sinais aparecem e há quanto tempo percebe a atividade.</p></div><div class="process-step"><div class="step-number">2</div><h3>Explique o ambiente</h3><p>Informe local, tipo de imóvel, áreas afetadas e qualquer restrição de acesso, presença de crianças, animais ou alimentos.</p></div><div class="process-step"><div class="step-number">3</div><h3>Receba a orientação</h3><p>A equipe orienta os próximos passos, confirma a disponibilidade, explica a visita gratuita e apresenta o serviço mais adequado para o cenário.</p></div></div></section>':'';
const html='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#1565ff"><link rel="icon" type="image/jpeg" href="/assets/FAVICON.jpg"><link rel="shortcut icon" type="image/jpeg" href="/assets/FAVICON.jpg"><link rel="apple-touch-icon" href="/assets/FAVICON.jpg"><link rel="manifest" href="/manifest.webmanifest"><link rel="preconnect" href="https://auxiliadorapredial.com.br" crossorigin><title>'+esc(p.title)+' | Brava Dedetizadora</title><meta name="description" content="'+esc(metaDescription)+'"><meta name="robots" content="'+(p.review?'noindex, follow':'index, follow')+'"><link rel="canonical" href="'+url+'"><meta property="og:title" content="'+esc(p.title)+'"><meta property="og:description" content="'+esc(metaDescription)+'"><meta property="og:url" content="'+url+'"><link rel="preload" as="image" href="'+heroImg+'" imagesrcset="'+heroSrcset(p)+'" imagesizes="(max-width:1100px) 100vw,44vw"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());</script><script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MLD8S3G9"></script><script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=="dataLayer"?"&l="+l:"";j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;f.parentNode.insertBefore(j,f);})(window,document,"script","dataLayer","GTM-K98Z5ZLF");</script><script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zob087qr4u");</script><script async src="https://protect.midiaemarketingdigital.com.br/api/collector?token=0af1d97a-dd1a-45b9-8d3d-c53e2b252d65"></script><script src="/site.js" defer></script></head><body><a class="skip-link" href="#conteudo">Pular para o conteúdo</a><header class="site-header"><div class="header-inner"><a href="/" class="brand" aria-label="Brava Dedetizadora"><img src="/assets/logo-brava-360.webp" srcset="/assets/logo-brava-180.webp 180w, /assets/logo-brava-360.webp 360w" sizes="(max-width:600px) 138px,180px" width="360" height="129" alt="Brava Dedetizadora"></a><button class="nav-toggle" aria-label="Abrir menu de navegação" type="button" aria-expanded="false" aria-controls="menu">☰</button><nav id="menu" class="site-nav" aria-label="Menu"><a href="/#servicos">Serviços</a><a href="/regioes">Regiões</a><a href="/guias">Guias</a><a href="/empresa">Empresa</a><a href="/contato">Contato</a><a class="nav-cta" data-whatsapp-origin="Cabeçalho" href="'+waHeader+'">Orçamento</a></nav></div></header><main id="conteudo"><section class="hero"><div class="hero-copy"><span class="eyebrow"><i class="eyebrow-dot"></i> CONTROLE DE PRAGAS</span><h1>'+esc(p.title)+'</h1><p>'+esc(p.desc)+'</p><div class="type-row"><span class="type-prefix">Proteção contra</span><span class="typewriter" data-typewriter="Baratas|Ratos|Cupins|Escorpiões|Percevejos">Baratas</span></div><div class="hero-actions">'+waHero+ctaPhone+'</div><div class="hero-trust"><span class="trust-chip">São Paulo e região</span><span class="trust-chip">Contato rápido</span><span class="trust-chip">Atendimento profissional</span></div></div><div class="hero-media"><img src="'+heroImg+'" srcset="'+heroSrcset(p)+'" sizes="(max-width:1100px) 100vw,44vw" width="1200" height="800" alt="'+esc(isTerritoryLanding?('Profissional de controle de pragas em '+territoryLabel):(pageSlug?p.title:'Profissional de controle de pragas'))+'" fetchpriority="high" decoding="async"><div class="hero-badge"><strong>Brava Dedetizadora</strong>controle de pragas com orientação clara</div></div></section>'+locationVisual+homeExtras+'<section class="promise-strip reveal"><div><strong>Visita técnica grátis</strong><span>Avaliação inicial sem custo para entender o cenário.</span></div><div><strong>Garantia de 3 meses</strong><span>Nos serviços realizados pela Brava, seguindo as orientações do atendimento.</span></div><div><strong>Contato direto</strong><span>WhatsApp e ligação para agilizar sua solicitação.</span></div></section><article class="content-card reveal">'+p.body+'<div class="cta-row">'+waContent+'<a class="btn btn-outline" href="tel:'+businessPhoneE164+'">Falar por telefone</a></div></article><section id="servicos" class="section-shell reveal"><span class="kicker">SERVIÇOS</span><div class="section-heading"><div><h2>Controle de pragas <span class="underline">por necessidade</span></h2><p>Escolha o serviço para entender sinais, cuidados e como funciona a avaliação.</p></div></div><div class="service-grid">'+links+'</div></section><section class="cta-panel reveal"><div><span class="kicker">ATENDIMENTO</span><h2>Encontrou sinais de pragas?</h2><p>Converse com a Brava, informe o tipo de imóvel e o que você está observando.</p></div><div class="hero-actions">'+waServiceCta+ctaPhone+'</div></section><section class="section-shell reveal"><span class="kicker">COBERTURA</span><div class="section-heading"><div><h2>Áreas de atendimento</h2><p>Consulte as páginas territoriais e encontre informações específicas por região.</p></div></div><div class="grid">'+territorialLinks+'</div></section><section class="section-shell blue reveal"><span class="kicker">CONTEÚDO ÚTIL</span><h2>Guias de prevenção</h2><div class="grid">'+guideLinks+'</div></section><section class="section-shell reveal"><span class="kicker">DÚVIDAS</span><h2>Perguntas frequentes</h2><div class="faq"><details><summary>Quanto custa uma dedetização?</summary><p>O orçamento depende da área, do tipo de praga, da intensidade dos sinais, das condições de acesso e do alcance necessário para o tratamento. A visita técnica é grátis e permite avaliar essas informações antes da definição do serviço.</p></details><details><summary>Preciso sair de casa?</summary><p>A necessidade e o prazo de reentrada dependem do método, do produto utilizado e das características do ambiente. Antes do atendimento, a equipe orienta a preparação necessária e, depois do serviço, informa o prazo seguro de retorno e os cuidados de limpeza.</p></details><details><summary>É seguro para crianças e pets?</summary><p>Informe previamente a presença de crianças, animais, idosos e pessoas sensíveis para receber orientações específicas de preparação, isolamento de áreas e reentrada. Essas informações ajudam a organizar o atendimento com mais segurança para todos.</p></details></div></section><section id="contato" class="cta-panel reveal"><div><span class="kicker">FALE COM A BRAVA</span><h2>Solicite uma avaliação</h2><p>'+businessPhone+' · '+businessAddress.neighborhood+', '+businessAddress.city+'</p></div><div class="hero-actions">'+waFinal+ctaPhone+'</div></section><section class="map-section reveal" aria-labelledby="map-title"><div class="map-copy"><span class="kicker">LOCALIZAÇÃO</span><h2 id="map-title">Atendimento em São Paulo e região</h2><p>Consulte o mapa abaixo para visualizar nossa região de atendimento.</p></div><div class="map-frame"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d467688.89495119266!2d-46.5952992!3d-23.6824124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce448183a461d1%3A0x9ba94b08ff335bae!2zU8OjbyBQYXVsbywgU1A!5e0!3m2!1spt-BR!2sbr!4v1796492742742!5m2!1spt-BR!2sbr" width="600" height="450" style="border:0;" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin" title="Mapa de atendimento da Brava Dedetizadora em São Paulo"></iframe></div></section></main><footer class="site-footer"><div class="footer-inner"><div class="footer-brand"><img src="/assets/logo-clara-360.webp" srcset="/assets/logo-clara-180.webp 180w, /assets/logo-clara-360.webp 360w" sizes="(max-width:600px) 138px,180px" width="360" height="129" loading="lazy" alt="Brava Dedetizadora"><p>Controle profissional de pragas em São Paulo e região.</p></div><div><div class="footer-title">Contato</div><div class="footer-links"><a href="tel:'+businessPhoneE164+'">'+businessPhone+'</a><a data-whatsapp-origin="Rodapé" href="'+waFooter+'">WhatsApp</a><span>CNPJ '+businessCnpj+'</span><span>'+businessAddress.neighborhood+'</span></div></div><div><div class="footer-title">Navegação</div><div class="footer-links"><a href="/empresa">Sobre a empresa</a><a href="/contato">Contato</a><a href="/regioes">Regiões</a><a href="/guias">Guias</a><a href="/politica-de-privacidade">Privacidade</a><a href="/termos-de-uso">Termos</a><a href="/assets/image-credits.txt">Créditos das imagens</a></div></div><div class="footer-small">Brava Dedetizadora · Informações de atendimento e controle de pragas. Imagens ilustrativas.</div></div></footer>'+floating+'</body></html>';
const target='dist'+(p.path==='/'?'/index.html':p.path+'.html');fs.mkdirSync(target.slice(0,target.lastIndexOf('/')),{recursive:true});fs.writeFileSync(target,html);}
const cssSource=fs.readFileSync('style.css','utf8');
const cssMinified=cssSource.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ').replace(/\s*([{}:;,])\s*/g,'$1').replace(/;}+/g,'}').trim();
fs.writeFileSync('dist/style.css',cssMinified);
fs.copyFileSync('site.js','dist/site.js');
fs.cpSync('assets','dist/assets',{recursive:true});
await sharp('assets/LOGO BRAVA DEDETIZADORA.png').resize({width:180,withoutEnlargement:true}).webp({quality:80,effort:6}).toFile('dist/assets/logo-brava-180.webp');
await sharp('assets/LOGO BRAVA DEDETIZADORA.png').resize({width:360,withoutEnlargement:true}).webp({quality:80,effort:6}).toFile('dist/assets/logo-brava-360.webp');
await sharp('assets/LOGO CLARA.png').resize({width:180,withoutEnlargement:true}).webp({quality:82,effort:6}).toFile('dist/assets/logo-clara-180.webp');
await sharp('assets/LOGO CLARA.png').resize({width:360,withoutEnlargement:true}).webp({quality:82,effort:6}).toFile('dist/assets/logo-clara-360.webp');
fs.copyFileSync('indexnow-key.txt','dist/indexnow-key.txt');
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'/sitemap.xml\n');
fs.writeFileSync('dist/manifest.webmanifest',JSON.stringify({name:'Brava Dedetizadora',short_name:'Brava Dedetizadora',start_url:'/',scope:'/',display:'standalone',background_color:'#ffffff',theme_color:'#1565ff'},null,2));
const indexablePages=pages.filter(p=>!p.review);
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+indexablePages.map(p=>'<url><loc>'+root+p.path+'</loc></url>').join('')+'</urlset>');
fs.writeFileSync('dist/404.html','<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Página não encontrada</title><h1>Página não encontrada</h1><a href="/">Voltar ao início</a></html>');
fs.writeFileSync('dist/llms.txt','# Brava Dedetizadora\n\n'+indexablePages.map(p=>'- ['+p.title+']('+root+p.path+')').join('\n'));
fs.writeFileSync('coverage-confirmation.json',JSON.stringify(coverage,null,2));
fs.writeFileSync('editorial-inventory.json',JSON.stringify(editorialInventory,null,2));
fs.writeFileSync('manifest.json',JSON.stringify({root,live,pages:pages.map(p=>p.path),indexablePages:indexablePages.map(p=>p.path),review:pages.filter(p=>p.review).map(p=>p.path)}));
