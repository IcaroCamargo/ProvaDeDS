import { test, expect } from '@playwright/test';

const MEU_RM   = 'COLOQUE AQUI SEU RM'
const BASE_URL = 'https://prova.carvalho.cc';

test('submissão completa da prova', async ({ browser }) => {
  const context = await browser.newContext({
    extraHTTPHeaders: { 'x-exam-student-id': MEU_RM },
  });
  const page = await context.newPage();

  await page.goto(BASE_URL);

  // Dry-run banner should NOT appear
  await expect(page.locator('#dry-run-banner')).not.toBeVisible();

  // escreva o teste a partir daqui
  await page.getByLabel("Número de Matrícula").fill("190585");
  await page.getByLabel("Nome Completo").fill("Icaro Dias Camargo");
  const repoUrl = page.getByLabel('URL do Repositório');

await expect(repoUrl).toBeVisible();
await repoUrl.fill('https://github.com/IcaroCamargo/ProvaDeDS');

await page.getByRole('button', { name: 'Iniciar Prova' }).click();
//Questão1
await page.getByText(
  'Um conjunto de casos de teste agrupados em torno de uma funcionalidade ou preocupação'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão2
await page.getByText(
  'Porque são os mais caros de escrever, executar e manter'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão3
await page.getByText(
  'Uma tupla com o valor atual do estado e uma função de atualização'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão4
await page.getByText(
  'Os serviços podem ser implantados, escalados e desenvolvidos de forma independente'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão5
await page.getByText(
  'Uma função que valida os dados de entrada, salva no banco de dados e envia um e-mail'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão6
await page.getByText(
  'Executa uma função de configuração antes de cada caso de teste individualmente'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão7
await page.getByText(
  'Quantas vezes a função foi chamada e com quais argumentos'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão8
await page.getByText(
  'A porcentagem do código de produção executada pela suite de testes'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão9
await page.getByText(
  'Testes unitários'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão10
await page.getByText(
  'Teste de integração'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão11
await page.getByText(
  'Incluir na lista de dependências um valor que é reatribuído dentro do próprio efeito'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão12
await page.getByText(
  'Os testes devem ser simples e legíveis — evite complexidade desnecessária'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão13
await page.getByText(
  'Executar um efeito colateral (ex: buscar dados, configurar uma inscrição) após a renderização'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão14
await page.getByText(
  "Don't Repeat Yourself — evite duplicar conhecimento ou lógica"
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão15
await page.getByText(
  'Para manter o teste rápido e determinístico, sem depender de um serviço externo'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();

//Questão16
await page.getByText(
  'Testa um único trecho de lógica de forma isolada, sem dependências externas'
).click();

await page.getByRole('button', { name: 'Próxima' }).click();


  

  // Confirmar envio
  // Remover o comentário quando terminar de escrever o código
  // await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});