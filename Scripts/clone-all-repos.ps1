# PowerShell script to clone all repositories with full Git history
$token = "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"
$repos = @(
    @{name='-ScreenPilot-'; full_name='ItsMehRAWRXD/-ScreenPilot-'}
    @{name='ai-tools-collection'; full_name='ItsMehRAWRXD/ai-tools-collection'}
    @{name='arcjet-example'; full_name='ItsMehRAWRXD/arcjet-example'}
    @{name='arcjet-example-nextjs'; full_name='ItsMehRAWRXD/arcjet-example-nextjs'}
    @{name='aws-cost-analyzer'; full_name='ItsMehRAWRXD/aws-cost-analyzer'}
    @{name='bootstrap-1757011171'; full_name='ItsMehRAWRXD/bootstrap-1757011171'}
    @{name='Burp'; full_name='ItsMehRAWRXD/Burp'}
    @{name='carmilla-base'; full_name='ItsMehRAWRXD/carmilla-base'}
    @{name='carmilla-encryption-system'; full_name='ItsMehRAWRXD/carmilla-encryption-system'}
    @{name='compiler-toolchain'; full_name='ItsMehRAWRXD/compiler-toolchain'}
    @{name='droplet-cloudinit-oneshot-reproducible-9l1o7'; full_name='ItsMehRAWRXD/droplet-cloudinit-oneshot-reproducible-9l1o7'}
    @{name='example-nextjs'; full_name='ItsMehRAWRXD/example-nextjs'}
    @{name='export-arcjet-example-dependabot-npm-and-yarn-arcjet-js-2ae4012b02'; full_name='ItsMehRAWRXD/export-arcjet-example-dependabot-npm-and-yarn-arcjet-js-2ae4012b02'}
    @{name='export-arcjet-example-dependabot-npm-and-yarn-dependencies-major-9585cc6ea9'; full_name='ItsMehRAWRXD/export-arcjet-example-dependabot-npm-and-yarn-dependencies-major-9585cc6ea9'}
    @{name='export-arcjet-example-dependabot-npm-and-yarn-dependencies-minor-9b27a195d5'; full_name='ItsMehRAWRXD/export-arcjet-example-dependabot-npm-and-yarn-dependencies-minor-9b27a195d5'}
    @{name='export-arcjet-example-dependabot-npm-and-yarn-nosecone-next-1-0-0-beta-10'; full_name='ItsMehRAWRXD/export-arcjet-example-dependabot-npm-and-yarn-nosecone-next-1-0-0-beta-10'}
    @{name='export-arcjet-example-nextjs-dependabot-npm-and-yarn-arcjet-js-2ae4012b02'; full_name='ItsMehRAWRXD/export-arcjet-example-nextjs-dependabot-npm-and-yarn-arcjet-js-2ae4012b02'}
    @{name='export-arcjet-example-nextjs-dependabot-npm-and-yarn-dependencies-major-9585cc6ea9'; full_name='ItsMehRAWRXD/export-arcjet-example-nextjs-dependabot-npm-and-yarn-dependencies-major-9585cc6ea9'}
    @{name='export-arcjet-example-nextjs-dependabot-npm-and-yarn-dependencies-minor-9b27a195d5'; full_name='ItsMehRAWRXD/export-arcjet-example-nextjs-dependabot-npm-and-yarn-dependencies-minor-9b27a195d5'}
    @{name='export-arcjet-example-nextjs-dependabot-npm-and-yarn-nosecone-next-1-0-0-beta-10'; full_name='ItsMehRAWRXD/export-arcjet-example-nextjs-dependabot-npm-and-yarn-nosecone-next-1-0-0-beta-10'}
    @{name='export-arcjet-example-nextjs-origin'; full_name='ItsMehRAWRXD/export-arcjet-example-nextjs-origin'}
    @{name='export-arcjet-example-origin'; full_name='ItsMehRAWRXD/export-arcjet-example-origin'}
    @{name='export-bootstrap-1757011171-origin'; full_name='ItsMehRAWRXD/export-bootstrap-1757011171-origin'}
    @{name='export-carmilla-base-origin'; full_name='ItsMehRAWRXD/export-carmilla-base-origin'}
    @{name='export-example-nextjs-copilot-fix-2965550c-2308-40ad-9534-c55be8598371'; full_name='ItsMehRAWRXD/export-example-nextjs-copilot-fix-2965550c-2308-40ad-9534-c55be8598371'}
    @{name='export-example-nextjs-dependabot-npm-and-yarn-dependencies-major-9585cc6ea9'; full_name='ItsMehRAWRXD/export-example-nextjs-dependabot-npm-and-yarn-dependencies-major-9585cc6ea9'}
    @{name='export-example-nextjs-dependabot-npm-and-yarn-dependencies-minor-9b27a195d5'; full_name='ItsMehRAWRXD/export-example-nextjs-dependabot-npm-and-yarn-dependencies-minor-9b27a195d5'}
    @{name='export-example-nextjs-dependabot-npm-and-yarn-nosecone-next-1-0-0-beta-10'; full_name='ItsMehRAWRXD/export-example-nextjs-dependabot-npm-and-yarn-nosecone-next-1-0-0-beta-10'}
    @{name='export-example-nextjs-origin'; full_name='ItsMehRAWRXD/export-example-nextjs-origin'}
    @{name='export-Game-Deception-origin'; full_name='ItsMehRAWRXD/export-Game-Deception-origin'}
    @{name='export-hon-origin'; full_name='ItsMehRAWRXD/export-hon-origin'}
    @{name='export-NotYours-dependabot-npm-and-yarn-arcjet-js-2ae4012b02'; full_name='ItsMehRAWRXD/export-NotYours-dependabot-npm-and-yarn-arcjet-js-2ae4012b02'}
    @{name='export-NotYours-dependabot-npm-and-yarn-dependencies-major-9585cc6ea9'; full_name='ItsMehRAWRXD/export-NotYours-dependabot-npm-and-yarn-dependencies-major-9585cc6ea9'}
    @{name='export-NotYours-dependabot-npm-and-yarn-dependencies-minor-9b27a195d5'; full_name='ItsMehRAWRXD/export-NotYours-dependabot-npm-and-yarn-dependencies-minor-9b27a195d5'}
    @{name='export-NotYours-dependabot-npm-and-yarn-nosecone-next-1-0-0-beta-10'; full_name='ItsMehRAWRXD/export-NotYours-dependabot-npm-and-yarn-nosecone-next-1-0-0-beta-10'}
    @{name='export-NotYours-origin'; full_name='ItsMehRAWRXD/export-NotYours-origin'}
    @{name='export-SaaSEncryptionSecurity-dependabot-npm-and-yarn-arcjet-js-2ae4012b02'; full_name='ItsMehRAWRXD/export-SaaSEncryptionSecurity-dependabot-npm-and-yarn-arcjet-js-2ae4012b02'}
    @{name='export-SaaSEncryptionSecurity-dependabot-npm-and-yarn-dependencies-major-9585cc6ea9'; full_name='ItsMehRAWRXD/export-SaaSEncryptionSecurity-dependabot-npm-and-yarn-dependencies-major-9585cc6ea9'}
    @{name='export-SaaSEncryptionSecurity-dependabot-npm-and-yarn-dependencies-minor-9b27a195d5'; full_name='ItsMehRAWRXD/export-SaaSEncryptionSecurity-dependabot-npm-and-yarn-dependencies-minor-9b27a195d5'}
    @{name='export-SaaSEncryptionSecurity-dependabot-npm-and-yarn-nosecone-next-1-0-0-beta-10'; full_name='ItsMehRAWRXD/export-SaaSEncryptionSecurity-dependabot-npm-and-yarn-nosecone-next-1-0-0-beta-10'}
    @{name='export-SaaSEncryptionSecurity-origin'; full_name='ItsMehRAWRXD/export-SaaSEncryptionSecurity-origin'}
    @{name='export-Star5IDE-cursor-add-local-ollama-connection-3cd3'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-add-local-ollama-connection-3cd3'}
    @{name='export-Star5IDE-cursor-add-local-ollama-connection-4dc0'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-add-local-ollama-connection-4dc0'}
    @{name='export-Star5IDE-cursor-add-local-ollama-connection-bc4e'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-add-local-ollama-connection-bc4e'}
    @{name='export-Star5IDE-cursor-add-local-ollama-connection-bff6'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-add-local-ollama-connection-bff6'}
    @{name='export-Star5IDE-cursor-add-local-ollama-connection-c435'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-add-local-ollama-connection-c435'}
    @{name='export-Star5IDE-cursor-automated-droplet-setup-and-deployment-73fb'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-automated-droplet-setup-and-deployment-73fb'}
    @{name='export-Star5IDE-cursor-automated-droplet-setup-with-cloud-init-0983'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-automated-droplet-setup-with-cloud-init-0983'}
    @{name='export-Star5IDE-cursor-automated-droplet-setup-with-cloud-init-4fc3'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-automated-droplet-setup-with-cloud-init-4fc3'}
    @{name='export-Star5IDE-cursor-automated-droplet-setup-with-cloud-init-960b'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-automated-droplet-setup-with-cloud-init-960b'}
    @{name='export-Star5IDE-cursor-automated-droplet-setup-with-cloud-init-b216'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-automated-droplet-setup-with-cloud-init-b216'}
    @{name='export-Star5IDE-cursor-automated-web-vulnerability-scanner-88fd'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-automated-web-vulnerability-scanner-88fd'}
    @{name='export-Star5IDE-cursor-automated-web-vulnerability-scanner-efab'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-automated-web-vulnerability-scanner-efab'}
    @{name='export-Star5IDE-cursor-bc-00b8e443-72d8-441b-8c27-99011a13078c-7be6'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-bc-00b8e443-72d8-441b-8c27-99011a13078c-7be6'}
    @{name='export-Star5IDE-cursor-bc-471a45cb-c6c5-466d-80ae-a489fc664379-449e'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-bc-471a45cb-c6c5-466d-80ae-a489fc664379-449e'}
    @{name='export-Star5IDE-cursor-bc-8f0bc901-1b2a-4766-bb5e-0e618ef9e510-bb9f'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-bc-8f0bc901-1b2a-4766-bb5e-0e618ef9e510-bb9f'}
    @{name='export-Star5IDE-cursor-bc-a6643161-6b53-4889-ba1c-7e7e14066b9d-213a'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-bc-a6643161-6b53-4889-ba1c-7e7e14066b9d-213a'}
    @{name='export-Star5IDE-cursor-bc-a71d1b40-a9c0-4591-ba27-12a7c249eddf-1f13'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-bc-a71d1b40-a9c0-4591-ba27-12a7c249eddf-1f13'}
    @{name='export-Star5IDE-cursor-bc-bc4f7be2-9841-42af-9c2b-923611d43467-10b1'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-bc-bc4f7be2-9841-42af-9c2b-923611d43467-10b1'}
    @{name='export-Star5IDE-cursor-bc-c0d74d77-789a-4d08-bcfb-f8fc697cf6df-ba93'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-bc-c0d74d77-789a-4d08-bcfb-f8fc697cf6df-ba93'}
    @{name='export-Star5IDE-cursor-bc-e689af09-f824-40ef-a1a6-b4bd5b0bf553-1283'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-bc-e689af09-f824-40ef-a1a6-b4bd5b0bf553-1283'}
    @{name='export-Star5IDE-cursor-fetch-all-uncensored-apis-2a77'; full_name='ItsMehRAWRXD/export-Star5IDE-cursor-fetch-all-uncensored-apis-2a77'}
    @{name='export-Star5IDE-feature-carmilla-carpatcher'; full_name='ItsMehRAWRXD/export-Star5IDE-feature-carmilla-carpatcher'}
    @{name='export-Star5IDE-origin'; full_name='ItsMehRAWRXD/export-Star5IDE-origin'}
    @{name='export-vitejs-vite-2raw6knb-cursor-what-is-this-a8e1'; full_name='ItsMehRAWRXD/export-vitejs-vite-2raw6knb-cursor-what-is-this-a8e1'}
    @{name='export-vitejs-vite-2raw6knb-origin'; full_name='ItsMehRAWRXD/export-vitejs-vite-2raw6knb-origin'}
    @{name='export-vitejs-vite-rjpwwsdb-itsmehrawrxd-patch-90463'; full_name='ItsMehRAWRXD/export-vitejs-vite-rjpwwsdb-itsmehrawrxd-patch-90463'}
    @{name='export-vitejs-vite-rjpwwsdb-origin'; full_name='ItsMehRAWRXD/export-vitejs-vite-rjpwwsdb-origin'}
    @{name='Final'; full_name='ItsMehRAWRXD/Final'}
    @{name='Game-Deception'; full_name='ItsMehRAWRXD/Game-Deception'}
    @{name='Hola-'; full_name='ItsMehRAWRXD/Hola-'}
    @{name='hon'; full_name='ItsMehRAWRXD/hon'}
    @{name='itsmehrawrxd'; full_name='ItsMehRAWRXD/itsmehrawrxd'}
    @{name='mIRC-Repository'; full_name='ItsMehRAWRXD/mIRC-Repository'}
    @{name='mIRC-Scan'; full_name='ItsMehRAWRXD/mIRC-Scan'}
    @{name='mRAWR'; full_name='ItsMehRAWRXD/mRAWR'}
    @{name='NotYours'; full_name='ItsMehRAWRXD/NotYours'}
    @{name='OhDang'; full_name='ItsMehRAWRXD/OhDang'}
    @{name='OhGee'; full_name='ItsMehRAWRXD/OhGee'}
    @{name='PolyCrypt'; full_name='ItsMehRAWRXD/PolyCrypt'}
    @{name='Quantum-'; full_name='ItsMehRAWRXD/Quantum-'}
    @{name='Rawr'; full_name='ItsMehRAWRXD/Rawr'}
    @{name='RawrXD'; full_name='ItsMehRAWRXD/RawrXD'}
    @{name='rawrz-app'; full_name='ItsMehRAWRXD/rawrz-app'}
    @{name='rawrz-clean'; full_name='ItsMehRAWRXD/rawrz-clean'}
    @{name='rawrz-http-encryptor'; full_name='ItsMehRAWRXD/rawrz-http-encryptor'}
    @{name='rawrz-security-platform'; full_name='ItsMehRAWRXD/rawrz-security-platform'}
    @{name='RawrZDesktop'; full_name='ItsMehRAWRXD/RawrZDesktop'}
    @{name='RawrZSecurityPlatform'; full_name='ItsMehRAWRXD/RawrZSecurityPlatform'}
    @{name='RollarCoaster'; full_name='ItsMehRAWRXD/RollarCoaster'}
    @{name='SaaSEncryptionSecurity'; full_name='ItsMehRAWRXD/SaaSEncryptionSecurity'}
    @{name='ScreenPilot'; full_name='ItsMehRAWRXD/ScreenPilot'}
    @{name='Star'; full_name='ItsMehRAWRXD/Star'}
    @{name='Star-2'; full_name='ItsMehRAWRXD/Star-2'}
    @{name='Star5IDE'; full_name='ItsMehRAWRXD/Star5IDE'}
    @{name='Star5IDE-BranchDocs'; full_name='ItsMehRAWRXD/Star5IDE-BranchDocs'}
    @{name='Tiny-Home-'; full_name='ItsMehRAWRXD/Tiny-Home-'}
    @{name='vitejs-vite-2raw6knb'; full_name='ItsMehRAWRXD/vitejs-vite-2raw6knb'}
    @{name='vitejs-vite-rjpwwsdb'; full_name='ItsMehRAWRXD/vitejs-vite-rjpwwsdb'}
    @{name='vs2022-universal-pe-packer'; full_name='ItsMehRAWRXD/vs2022-universal-pe-packer'}
    @{name='Web-Based-IDE-Wrapped-Generator'; full_name='ItsMehRAWRXD/Web-Based-IDE-Wrapped-Generator'}
    @{name='XD'; full_name='ItsMehRAWRXD/XD'}
    @{name='Zencoder'; full_name='ItsMehRAWRXD/Zencoder'}
)

foreach ($repo in $repos) {
    $repoName = $repo.name
    $cloneUrl = "https://$token@github.com/$($repo.full_name).git"
    Write-Host "Cloning $repoName with all branches..." -ForegroundColor Yellow
    try {
        git clone --mirror $cloneUrl "$repoName.git"
        git clone "$repoName.git" $repoName
        Remove-Item "$repoName.git" -Recurse -Force
        Write-Host "Successfully cloned $repoName with all branches" -ForegroundColor Green
    } catch {
        Write-Host "Failed to clone $repoName : $($_.Exception.Message)" -ForegroundColor Red
    }
}
