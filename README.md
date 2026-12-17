# Morada V6 — piloto demonstrativo

## Atualização no GitHub Pages
Extraia o ZIP e envie **todos** os arquivos e a pasta vendor para a raiz do repositório pilot. Substitua os arquivos antigos. Inclua shared-v6.js junto de index.html, admin.html e imovel.html; o nome novo evita carregar o JavaScript da versão antiga pelo cache. Os arquivos antigos app.js, imovel.js e shared.js das versões anteriores não são usados na V6.
Depois da publicação, recarregue o site (Ctrl+F5).
- Site: https://imobcerqueiracesar.github.io/pilot/
- Painel: https://imobcerqueiracesar.github.io/pilot/admin.html
- Senha de teste: Morada123 (M maiúsculo, sem espaço).

## Cadastro e localização
- No formulário, informe CEP (opcional), rua, número e bairro. O município do piloto é Cerqueira César/SP.
- Buscar CEP consulta ViaCEP; se o CEP for geral, preencha rua e bairro manualmente.
- Localizar endereço busca a posição por Photon. A busca também é executada no envio se não houver posição cadastrada. Não há pesquisa a cada caractere.
- Confira o marcador. Caso encontre somente a rua, arraste o marcador ou clique no ponto exato e clique em Confirmar posição. O botão de conferência no Google Maps abre a busca pelo endereço em outra aba, sem exigir uma chave de API.
- Se a busca falhar, o anúncio pode ser enviado para revisão. Anúncios publicados SEM posição confiável continuam na lista pública; o marcador só aparece quando existir uma localização válida. Alterar o endereço invalida a posição anterior.
- Os três imóveis fictícios mantêm posições ilustrativas. Se tiver ocultado/excluído algum deles, use Restaurar exemplos no painel (recoloca somente os três exemplos; preserva outros anúncios). A opção Limpar filtros restaura a lista de publicados.

## Dependências e limites
O mapa utiliza Leaflet 1.6.0 incluído localmente (licença em vendor/leaflet/LICENSE.txt) e mosaicos OpenStreetMap. O servidor de demonstração Photon (https://github.com/komoot/photon) permite buscas muito ocasionais, sem garantia de disponibilidade; não é infraestrutura para produção. ViaCEP (https://viacep.com.br/) não fornece localização exata de porta. A geocodificação pode identificar a rua ou o número incorretamente e exige conferência. A integração programática com Google Maps não foi ativada; para migrar, configure um provedor autorizado e cumpra suas condições, incluindo credenciais e faturamento quando aplicável. As fotos de exemplo são externas.

**Este ZIP não integra o Supabase.** Os anúncios e fotos ficam apenas no localStorage de cada navegador, na mesma origem HTTPS. Os dados locais da versão anterior são preservados; recarregue a página caso necessário. A senha Morada123 está no código e não oferece proteção real. Utilize dados fictícios. Para uso real, implemente armazenamento central, autenticação administrativa e permissões, proteção contra spam, serviço de geocodificação adequado, gerenciamento de imagens e privacidade.
