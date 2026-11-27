$mongod = Get-Command mongod.exe -ErrorAction Stop
$projectRoot = Split-Path -Parent $PSScriptRoot
$dbPath = Join-Path $projectRoot 'db'

if (-not (Test-Path $dbPath)) {
    New-Item -ItemType Directory -Path $dbPath | Out-Null
}

& $mongod.Source --dbpath $dbPath --port 27018 --bind_ip 127.0.0.1
if ($LASTEXITCODE -ne 0) {
    throw "MongoDB stopped with exit code $LASTEXITCODE."
}
