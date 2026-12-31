type CertificateDetails = {
	title?: string;
	firstIssued?: string;
	issued?: string;
	expires?: string;
};

// Key by PDF filename so moving a certificate to historical/ preserves its dates.
export const dates: Partial<Record<string, CertificateDetails>> = {
	'212442 ACASSA CERT.pdf': {
		title: 'Yale Cordage Industrial Single Braid Eye Splicer',
		issued: '2024-02-13',
		expires: '2025-02-12'
	},
	'Google Education Deployment.pdf': { firstIssued: '2024-12-18', expires: '2026-12-18' },
	'Google Education Sales.pdf': { firstIssued: '2024-12-18', expires: '2026-12-18' },
	'Google Workspace Deployment.pdf': { firstIssued: '2024-12-06', expires: '2026-12-06' },
	'Google Workspace Sales.pdf': { firstIssued: '2024-12-06', expires: '2026-12-06' },
	'pfSense Fundamentals.pdf': { firstIssued: '2026-01-07', expires: '2027-01-07' },
	'pfSense Recertification.pdf': {
		firstIssued: '2026-01-07',
		issued: '2026-12-30',
		expires: '2027-12-30'
	},
	'Unifi Introduction to VLANs.pdf': { firstIssued: '2026-02-17' }
};
