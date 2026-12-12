# Morada — piloto demonstrativo

Abra `index.html` ou publique os arquivos no GitHub Pages. O mapa usa Leaflet e OpenStreetMap e requer internet.

**IMPORTANTE:** esta versão é um protótipo de interface, não uma plataforma de anúncios operacional. Os anúncios, aprovações e dados enviados pelo formulário ficam somente no `localStorage` do navegador usado. Não são compartilhados entre dispositivos, não chegam ao administrador e podem desaparecer ao limpar os dados do navegador. O painel `admin.html` não tem autenticação e não deve armazenar informações reais.

Para operar de verdade, será necessário criar um projeto Supabase, configurar tabelas, armazenamento de imagens, autenticação administrativa, políticas RLS e um endpoint seguro de envio público com validação, limites de uso e antispam. Não exponha chave `service_role` no frontend. Só após isso o cadastro e a aprovação funcionarão entre usuários.

Os três imóveis, endereços e posições são fictícios e ilustrativos. Fotos de exemplo dependem de conexão externa. O mapa pode ser bloqueado por rede/provedor; publicar no GitHub Pages não garante seu funcionamento.

Cada anúncio tem página individual `imovel.html?id=demo1`, galeria ilustrativa, mapa e WhatsApp de teste. Marcadores e cartões abrem a página em nova aba. O número configurado é 14 99618-6625.
