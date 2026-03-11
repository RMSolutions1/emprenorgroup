# Subir proyecto al VPS Dattaweb (66.97.38.130)
# Uso: .\scripts\deploy-vps.ps1
# Requiere: tener SSH/SCP configurado (clave o contraseña) hacia root@66.97.38.130

$VPS_USER = "root"
$VPS_HOST = "66.97.38.130"
$VPS_PATH = "/var/www/emprenor"
$LOCAL_PATH = $PSScriptRoot + "\.."

Write-Host "Empaquetando proyecto (excluyendo node_modules y .next)..." -ForegroundColor Cyan
$tempDir = [System.IO.Path]::GetTempPath() + "emprenor-deploy-" + [guid]::NewGuid().ToString("n").Substring(0,8)
New-Item -ItemType Directory -Path $tempDir -Force | Out-Null

# Copiar archivos necesarios (sin node_modules ni .next ni .git)
$exclude = @("node_modules", ".next", ".git", ".env.local", "*.log")
Get-ChildItem -Path $LOCAL_PATH -Force | Where-Object {
    $name = $_.Name
    $excluded = $false
    foreach ($e in $exclude) {
        if ($e -like "*.*") { if ($name -like $e) { $excluded = $true; break } }
        elseif ($name -eq $e) { $excluded = $true; break }
    }
    -not $excluded
} | Copy-Item -Destination $tempDir -Recurse -Force -ErrorAction SilentlyContinue

# Crear archivo con lista de archivos a subir (para rsync si lo tuvieran) o usar SCP
Write-Host "Subiendo a ${VPS_USER}@${VPS_HOST}:${VPS_PATH} ..." -ForegroundColor Cyan
Write-Host "Ejecuta manualmente (en PowerShell o CMD):" -ForegroundColor Yellow
Write-Host ""
Write-Host "  scp -r `"$tempDir\*`" ${VPS_USER}@${VPS_HOST}:${VPS_PATH}/" -ForegroundColor White
Write-Host ""
Write-Host "O desde la raiz del proyecto:" -ForegroundColor Yellow
Write-Host "  scp -r . ${VPS_USER}@${VPS_HOST}:${VPS_PATH}/" -ForegroundColor White
Write-Host ""
Write-Host "Luego en el VPS:" -ForegroundColor Yellow
Write-Host "  ssh ${VPS_USER}@${VPS_HOST}" -ForegroundColor White
Write-Host "  cd ${VPS_PATH} && npm ci && npm run build && pm2 restart emprenor" -ForegroundColor White
Write-Host ""
Write-Host "Carpeta temporal: $tempDir" -ForegroundColor Gray
