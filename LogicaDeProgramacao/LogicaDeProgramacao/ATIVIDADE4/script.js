function CalcularIR(basePrm)
{
    if (typeof basePrm !=="number" || !isFinite(basePrm) || basePrm < 0)
        {
            throw new Error("Base inválida. Informe um número >= 0.");

    }

}