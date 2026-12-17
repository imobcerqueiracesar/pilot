# Morada — piloto atualizado

## Publicação no GitHub Pages
Extraia o ZIP e envie **os arquivos de dentro da pasta** para a raiz do repositório `pilot`, substituindo os antigos. Mantenha `index.html`, `admin.html`, `imovel.html`, `shared.js` e `style.css` no mesmo nível. O GitHub Pages publica o site principal em `https://imobcerqueiracesar.github.io/pilot/` e o painel em `https://imobcerqueiracesar.github.io/pilot/admin.html`.

## Funcionalidades
- Busca por imóveis para alugar ou comprar, filtros, mapa com marcadores e páginas individuais.
- Formulário com upload de até 10 fotografias, pré-visualização e compressão.
- Painel administrativo com tabela, cadastro, edição, aprovação, reprovação, ocultação, reativação e exclusão.
- A aba Administração foi retirada do menu público.
- Senha demonstrativa do painel: `Morada123`.

## LIMITAÇÕES IMPORTANTES
**Este ZIP é um protótipo local e NÃO tem integração real com Supabase.** O formulário e o painel usam `localStorage` do navegador. Assim, um anúncio enviado em outro dispositivo não aparecerá no seu painel. Fotos grandes podem exceder a cota de armazenamento local. A senha está visível no JavaScript, portanto NÃO protege os dados. Não cadastre informações reais nem divulgue o painel como seguro. Para operação real, é obrigatório integrar Supabase Auth, banco de dados com políticas RLS, Storage com permissões e proteção contra abuso em envios anônimos.

Os mapas dependem de OpenStreetMap/Leaflet e as imagens demonstrativas dependem de conexão com a internet. Os imóveis e endereços de demonstração são fictícios; as coordenadas são apenas ilustrativas.

## Testes recomendados
1. Abrir o site e conferir mapa e filtros.
2. Enviar um anúncio com fotografias no formulário.
3. Abrir `admin.html` **no mesmo navegador** e digitar `Morada123`.
4. Aprovar o anúncio e verificar que aparece no site público.
5. Ocultar, reativar, editar fotos e excluir.

Para testar de outro navegador ou dispositivo será necessário o Supabase.
\n\nAtualização: campo de coordenadas removido; busca de endereço por Nominatim com marcador ajustável; aba Fale Conosco com WhatsApp (14) 99618-6625. O serviço público Nominatim possui limites de uso e não garante precisão de número de porta. É necessário conferir o marcador. Os dados seguem locais ao navegador, sem sincronização ou segurança de produção.\n