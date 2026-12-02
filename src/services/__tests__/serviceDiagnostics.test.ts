import { collectServiceDiagnostics, SERVICE_API_REGISTRY } from '../serviceDiagnostics';

describe('Service diagnostics', () => {
  it('keeps a registry of previously unwired APIs', () => {
    expect(Object.keys(SERVICE_API_REGISTRY).length).toBeGreaterThan(30);
  });

  it('collects diagnostics without throwing', () => {
    const diagnostics = collectServiceDiagnostics();
    expect(Object.keys(diagnostics).length).toBeGreaterThan(10);
    expect(diagnostics).toHaveProperty('levelMatch');
  });
});
