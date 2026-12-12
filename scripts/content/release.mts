interface ReleaseReview {
  pilotReady: boolean;
  licenseReady: boolean;
  rightsReady: boolean;
  lockfileSha256: string;
  audit: unknown;
  auditEvidenceReady: boolean;
}

export function releaseIssues({pilotReady, licenseReady, rightsReady, lockfileSha256, audit, auditEvidenceReady}: ReleaseReview): string[] {
  const issues: string[] = [];
  if (!pilotReady) issues.push('Falta verificar la entrega editorial del piloto P11.');
  if (!licenseReady) issues.push('Faltan la licencia de distribución y los textos aplicables de terceros.');
  if (!rightsReady) issues.push('Falta el registro de derechos de distribución de código, contenido y activos.');

  const record = audit && typeof audit === 'object' ? audit as Record<string, unknown> : {};
  if (record.lockfileSha256 !== lockfileSha256) issues.push('Falta una auditoría del lockfile vigente.');
  else if (record.status !== 'reviewed' || !auditEvidenceReady) {
    issues.push('Está pendiente la revisión de la auditoría de dependencias.');
  } else if (record.unmitigatedCritical !== 0) {
    issues.push('La auditoría debe acreditar cero vulnerabilidades críticas sin mitigación.');
  }
  return issues;
}
