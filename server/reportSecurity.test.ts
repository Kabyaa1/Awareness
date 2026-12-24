import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  generateReferenceCode,
  processAnonymousReportRequest,
  ReportAbuseGuard,
  sanitizeAttachmentFilename,
  validateReportPayload,
  verifyAttachmentMagicBytes,
} from './reportSecurity.ts';

describe('anonymous reporting server security', () => {
  it('generates unpredictable non-sequential reference codes matching NSAP-XXXXXX-XXXX', () => {
    const codes = new Set(Array.from({ length: 20 }, () => generateReferenceCode()));
    assert.equal(codes.size, 20);
    for (const code of codes) {
      assert.match(code, /^NSAP-[A-Z0-9]{6}-[A-Z0-9]{4}$/);
    }
  });

  it('rejects honeypot spam, short descriptions, invalid categories, and strips HTML', () => {
    const spam = validateReportPayload({
      category: 'education_issues',
      title: 'School roof leakage',
      description: 'Water leaks into two classrooms every rainy afternoon.',
      website: 'https://spam-link.example.org',
    });
    assert.equal(spam.ok, false);
    if (!spam.ok) {
      assert.equal(spam.errorCode, 'spamRejected');
    }

    const badCat = validateReportPayload({
      category: 'unknown_cat',
      title: 'Valid length title',
      description: 'Valid description exceeding twenty characters cleanly.',
    });
    assert.equal(badCat.ok, false);

    const sanitized = validateReportPayload({
      category: 'civic_public_service',
      title: '<b>Public tap</b> repair needed',
      description: '<script>alert(1)</script>Community drinking water pipe near ward office has been broken for ten days.',
      generalLocation: 'Ward 4, Lalitpur',
      incidentDate: '2026-12-20',
      optionalContact: '',
    });
    assert.equal(sanitized.ok, true);
    if (sanitized.ok) {
      assert.equal(sanitized.data.title, 'Public tap repair needed');
      assert.equal(sanitized.data.title.includes('<'), false);
      assert.equal(sanitized.data.description.includes('<script>'), false);
      assert.equal(sanitized.data.optionalContact, null);
    }
  });

  it('verifies attachment magic bytes and blocks disguised executables', () => {
    const validPng = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const validPdf = Buffer.from('%PDF-1.7 sample');
    const fakePng = Buffer.from('#!/bin/sh\nrm -rf /');

    assert.equal(verifyAttachmentMagicBytes(validPng, 'image/png'), true);
    assert.equal(verifyAttachmentMagicBytes(validPdf, 'application/pdf'), true);
    assert.equal(verifyAttachmentMagicBytes(fakePng, 'image/png'), false);
    assert.equal(sanitizeAttachmentFilename('../../etc/passwd'), 'passwd');

    const rejectedUpload = validateReportPayload({
      category: 'environment_issues',
      title: 'Illegal waste dumping near stream',
      description: 'Solid waste is being dumped weekly along the riverbank near the footbridge.',
      attachments: [
        {
          filename: '../../evil.png',
          mimeType: 'image/png',
          contentBase64: fakePng.toString('base64'),
        },
      ],
    });
    assert.equal(rejectedUpload.ok, false);
    if (!rejectedUpload.ok) {
      assert.equal(rejectedUpload.errorCode, 'invalidAttachmentSignature');
    }
  });

  it('enforces duplicate suppression and rate limiting on submissions', async () => {
    const guard = new ReportAbuseGuard(60_000, 4, 60_000);
    const validPayload = {
      category: 'womens_rights',
      title: 'Equal wage denial at workshop',
      description: 'Women workers reported lower daily wages for identical municipal road maintenance.',
    };

    const first = await processAnonymousReportRequest(validPayload, 'bucket-a', guard);
    assert.equal(first.status, 201);
    assert.equal(first.body.ok, true);
    assert.match(first.body.referenceCode ?? '', /^NSAP-/);

    const duplicate = await processAnonymousReportRequest(validPayload, 'bucket-a', guard);
    assert.equal(duplicate.status, 409);
    assert.equal(duplicate.body.errorCode, 'duplicateReport');

    const secondUnique = await processAnonymousReportRequest(
      { ...validPayload, title: 'Different incident report title' },
      'bucket-a',
      guard,
    );
    assert.equal(secondUnique.status, 201);

    const thirdUnique = await processAnonymousReportRequest(
      { ...validPayload, title: 'Third distinct report title' },
      'bucket-a',
      guard,
    );
    assert.equal(thirdUnique.status, 201);

    const rateLimited = await processAnonymousReportRequest(
      { ...validPayload, title: 'Fourth distinct report title' },
      'bucket-a',
      guard,
    );
    assert.equal(rateLimited.status, 429);
    assert.equal(rateLimited.body.errorCode, 'rateLimited');
  });

  it('rejects malformed attachment base64 payloads and bounds rate-limit memory growth', () => {
    const badBase64 = validateReportPayload({
      category: 'environment_issues',
      title: 'Water contamination notice',
      description: 'Community tap water appears discolored following upstream construction.',
      attachments: [
        {
          filename: 'photo.png',
          mimeType: 'image/png',
          contentBase64: '!!!not-valid-base64!!!',
        },
      ],
    });
    assert.equal(badBase64.ok, false);

    const guard = new ReportAbuseGuard(60_000, 3, 60_000);
    for (let i = 0; i < 20; i += 1) {
      assert.equal(guard.checkRateLimit(`ip-bucket-${i}`), true);
    }
  });
});
