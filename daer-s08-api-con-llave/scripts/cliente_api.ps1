$BaseUrl = "http://127.0.0.1:8000"
$Headers = @{
    Authorization = "Token admin-token-de-laboratorio-0000000000001"
}

$Producto = @{
    nombre = "Producto cliente API $(Get-Random)"
    categoria = 1
    precio = "2.50"
    stock = 5
    descripcion = "Creado desde el cliente PowerShell."
}

$CuerpoCrear = $Producto | ConvertTo-Json

$Creado = Invoke-RestMethod `
    -Uri "$BaseUrl/api/productos/" `
    -Method Post `
    -Headers $Headers `
    -Body $CuerpoCrear `
    -ContentType "application/json" `
    -StatusCodeVariable codigoCrear

"CREAR: $codigoCrear"
"ID: $($Creado.id)"

$CuerpoModificar = @{
    stock = 9
} | ConvertTo-Json

$Modificado = Invoke-RestMethod `
    -Uri "$BaseUrl/api/productos/$($Creado.id)/" `
    -Method Patch `
    -Headers $Headers `
    -Body $CuerpoModificar `
    -ContentType "application/json" `
    -StatusCodeVariable codigoModificar

"MODIFICAR: $codigoModificar"
"STOCK: $($Modificado.stock)"

$Consultado = Invoke-RestMethod `
    -Uri "$BaseUrl/api/productos/$($Creado.id)/" `
    -Method Get `
    -Headers $Headers `
    -StatusCodeVariable codigoConsultar

"CONSULTAR: $codigoConsultar"
"NOMBRE: $($Consultado.nombre)"

Invoke-RestMethod `
    -Uri "$BaseUrl/api/productos/$($Creado.id)/" `
    -Method Delete `
    -Headers $Headers `
    -StatusCodeVariable codigoBorrar | Out-Null

"BORRAR: $codigoBorrar"

try {
    Invoke-RestMethod `
        -Uri "$BaseUrl/api/productos/$($Creado.id)/" `
        -Method Get `
        -Headers $Headers `
        -StatusCodeVariable codigoPostBorrado | Out-Null
}
catch {
    $codigoPostBorrado = [int]$_.Exception.Response.StatusCode
}

"CONSULTAR DESPUES DE BORRAR: $codigoPostBorrado"
