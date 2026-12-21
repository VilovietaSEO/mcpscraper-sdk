import pytest
from pydantic import ValidationError

from mcpscraper.mcp_models.search_serp import SearchSerpInput


def test_google_search_page_limits():
    for pages in range(1, 11):
        assert SearchSerpInput(query="California trails", pages=pages).pages == pages
    for pages in (0, 11):
        with pytest.raises(ValidationError):
            SearchSerpInput(query="California trails", pages=pages)


def test_rest_search_accepts_ten_pages():
    from mcpscraper.models import HarvestSyncRequest

    assert HarvestSyncRequest(query="California trails", serpOnly=True, pages=10).pages == 10
    with pytest.raises(ValidationError):
        HarvestSyncRequest(query="California trails", serpOnly=True, pages=11)
