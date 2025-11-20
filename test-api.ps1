# test-api.ps1 - pruebas básicas para la ToDo API

$base = "http://localhost:3000/tasks"

Write-Host "1) GET /tasks (inicial)"
Invoke-RestMethod $base | ConvertTo-Json -Depth 10
Write-Host "--------------------------------------"

Write-Host "2) POST /tasks (crear)"
$body = '{ "title": "Comprar comida", "description": "Ir al super" }'
$t = Invoke-RestMethod -Method POST $base -Headers @{ "Content-Type" = "application/json" } -Body $body
$t | ConvertTo-Json -Depth 10
Write-Host "Id creado: $($t.id)"
Write-Host "--------------------------------------"

Write-Host "3) GET /tasks (después de crear)"
Invoke-RestMethod $base | ConvertTo-Json -Depth 10
Write-Host "--------------------------------------"

Write-Host "4) GET /tasks/:id"
Invoke-RestMethod "$base/$($t.id)" | ConvertTo-Json -Depth 10
Write-Host "--------------------------------------"

Write-Host "5) PUT /tasks/:id (actualizar)"
$update = '{ "title": "Comprar comida y bebida", "completed": true }'
Invoke-RestMethod -Method PUT "$base/$($t.id)" -Headers @{ "Content-Type" = "application/json" } -Body $update | ConvertTo-Json -Depth 10
Write-Host "--------------------------------------"

Write-Host "6) DELETE /tasks/:id"
Invoke-RestMethod -Method DELETE "$base/$($t.id)" | ConvertTo-Json -Depth 10
Write-Host "--------------------------------------"

Write-Host "7) GET /tasks (final)"
Invoke-RestMethod $base | ConvertTo-Json -Depth 10
Write-Host "FIN."
