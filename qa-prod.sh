#!/bin/bash
# Validation de la production ENERQIS sur Vercel
B="https://enerqis-seven.vercel.app"
H='x-admin-password: enerqis2026'
J='Content-Type: application/json'
PNG="iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
ok=0; ko=0
chk() {
  if [ "$1" = "$2" ]; then ok=$((ok+1)); echo "PASS — $3"
  else ko=$((ko+1)); echo "FAIL — $3 (attendu $2, obtenu $1)"; fi
}

echo "══1. PAGES"
code=$(curl -s -o /tmp/h.html -w "%{http_code}" "$B/")
chk "$code" "200" "accueil HTTP200"
grep -q "<title>ENERQIS" /tmp/h.html && chk "y" "y" "titre ENERQIS" || chk "n" "y" "titre ENERQIS"
grep -q 'lang="fr"' /tmp/h.html && chk "y" "y" "lang=fr" || chk "n" "y" "lang=fr"

echo "══2. API PUBLIQUES"
code=$(curl -s -o /tmp/t.json -w "%{http_code}" "$B/api/texts"); chk "$code" "200" "GET /api/texts"
code=$(curl -s -o /tmp/a.json -w "%{http_code}" "$B/api/articles"); chk "$code" "200" "GET /api/articles"
n=$(python3 -c "import json;print(len(json.load(open('/tmp/a.json'))['articles']))" 2>/dev/null || echo 0)
chk "$n" "6" "6 articles de départ"
code=$(curl -s -o /tmp/p.json -w "%{http_code}" "$B/api/pages"); chk "$code" "200" "GET /api/pages"

echo "══3. SÉCURITÉ ADMIN (ADMIN_PASSWORD actif)"
code=$(curl -s -o /dev/null -w "%{http_code}" "$B/api/messages"); chk "$code" "401" "GET messages sans mdp →401"
code=$(curl -s -o /dev/null -w "%{http_code}" -H "$H" "$B/api/messages"); chk "$code" "200" "GET messages avec mdp →200"
code=$(curl -s -o /dev/null -w "%{http_code}" -X PUT -H "$H" -H "$J" -d '{"_qa":"t"}' "$B/api/texts"); chk "$code" "200" "PUT texts avec mdp →200"
code=$(curl -s -o /dev/null -w "%{http_code}" -X PUT -H "$J" -d '{"_qa":"t"}' "$B/api/texts"); chk "$code" "401" "PUT texts sans mdp →401"
curl -s -o /dev/null -X DELETE -H "$H" "$B/api/texts"

echo "══4. ÉCRITURES END-TO-END"
code=$(curl -s -o /dev/null -w "%{http_code}" -X POST -H "$J" -d '{"type":"contact","email":"validation@enerqis.ma","message":"Test validation production."}' "$B/api/messages")
chk "$code" "200" "formulaire contact (public)"
curl -s -X PUT -H "$H" -H "$J" -d '{"value":[{"slug":"qa-live","title":"Service TEST EN LIGNE","description":"x","livrables":[],"icon":"compass"}]}' -o /dev/null "$B/api/pages/services"
code=$(curl -s "$B/api/pages" | grep -c "Service TEST EN LIGNE")
chk "$code" "1" "pages/services enregistré puis relu"
curl -s -o /dev/null -X DELETE -H "$H" "$B/api/pages/services"
up=$(curl -s -X POST -H "$H" -H "$J" -d "{\"name\":\"prod-test.png\",\"type\":\"image/png\",\"data\":\"$PNG\"}" "$B/api/upload")
code=$(echo "$up" | python3 -c "import json,sys; u=json.load(sys.stdin).get('url',''); print('SUPA' if 'supabase.co' in u else 'KO')" 2>/dev/null || echo KO)
chk "$code" "SUPA" "upload image → Supabase Storage"
img_url=$(echo "$up" | python3 -c "import json,sys; print(json.load(sys.stdin).get('url',''))" 2>/dev/null)
if [ -n "$img_url" ]; then
  code=$(curl -s -o /dev/null -w "%{http_code}" "$img_url"); chk "$code" "200" "image téléversée servie publiquement"
fi

echo "══5. NETTOYAGE"
ids=$(curl -s -H "$H" "$B/api/messages" | python3 -c "import json,sys; print(' '.join(m['id'] for m in json.load(sys.stdin).get('messages',[]) if 'validation production' in str(m.get('message',''))))" 2>/dev/null)
for id in $ids; do curl -s -o /dev/null -X DELETE -H "$H" "$B/api/messages/$id"; done
echo "messages de test supprimés"

echo
echo "════ RÉSUMÉ PRODUCTION : $ok OK / $ko ÉCHEC ════"
[ "$ko" = "0" ]
